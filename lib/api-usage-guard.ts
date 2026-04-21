import { type NextRequest, NextResponse } from "next/server"
import { createServerClient } from "@/lib/supabase"

const FREE_LIMIT = 10
const PREMIUM_LIMIT = Number.MAX_SAFE_INTEGER
const SUSPICIOUS_BLOCK_MS = 10 * 60 * 1000
const RAPID_REQUEST_MS = 500
const FAILURE_WINDOW_MS = 2 * 60 * 1000
const RAPID_FAILURE_THRESHOLD = 3
const INPUT_WINDOW_MS = 60 * 1000
const MAX_UNIQUE_INPUTS_PER_MIN = 12

type UsageRow = {
  user_id: string
  requests_count: number
  last_reset: string
}

type SuspiciousState = {
  lastRequestAt: number
  lastInput: string | null
  alphaSequenceStreak: number
  rapidFailureCount: number
  lastFailureAt: number
  blockedUntil: number
  inputHistory: Array<{ value: string; at: number }>
}

export type ApiUsageInfo = {
  remainingRequests: number
  totalLimit: number
}

export type GuardContext = {
  key: string
}

export type GuardResult =
  | { ok: true; usage: ApiUsageInfo; context: GuardContext }
  | { ok: false; response: NextResponse }

declare global {
  // eslint-disable-next-line no-var
  var __suspiciousStateMap: Map<string, SuspiciousState> | undefined
}

function getSuspiciousMap() {
  if (!globalThis.__suspiciousStateMap) {
    globalThis.__suspiciousStateMap = new Map<string, SuspiciousState>()
  }
  return globalThis.__suspiciousStateMap
}

function getIpAddress(request: NextRequest): string {
  const xff = request.headers.get("x-forwarded-for")
  if (xff) return xff.split(",")[0].trim()
  return request.headers.get("x-real-ip")?.trim() || "unknown"
}

function getTodayIsoDate() {
  return new Date().toISOString().split("T")[0]
}

function isSequentialAlphabetical(prev: string, current: string): boolean {
  if (prev.length !== 1 || current.length !== 1) return false
  const prevCode = prev.toLowerCase().charCodeAt(0)
  const currCode = current.toLowerCase().charCodeAt(0)
  const isAlpha = (code: number) => code >= 97 && code <= 122
  return isAlpha(prevCode) && isAlpha(currCode) && currCode === prevCode + 1
}

function getState(key: string): SuspiciousState {
  const map = getSuspiciousMap()
  const existing = map.get(key)
  if (existing) return existing

  const created: SuspiciousState = {
    lastRequestAt: 0,
    lastInput: null,
    alphaSequenceStreak: 0,
    rapidFailureCount: 0,
    lastFailureAt: 0,
    blockedUntil: 0,
    inputHistory: [],
  }
  map.set(key, created)
  return created
}

function buildSuspiciousResponse(): NextResponse {
  return NextResponse.json({ error: "Too many suspicious requests" }, { status: 429 })
}

function applySuspiciousSignals(state: SuspiciousState, input?: string) {
  const now = Date.now()

  if (state.blockedUntil > now) {
    return { blocked: true as const }
  }

  let suspiciousHits = 0
  if (state.lastRequestAt > 0 && now - state.lastRequestAt < RAPID_REQUEST_MS) {
    suspiciousHits += 1
  }

  const normalizedInput = input?.trim().toLowerCase() || ""
  if (normalizedInput) {
    if (state.lastInput && isSequentialAlphabetical(state.lastInput, normalizedInput)) {
      state.alphaSequenceStreak += 1
    } else {
      state.alphaSequenceStreak = 0
    }

    if (state.alphaSequenceStreak >= 3) suspiciousHits += 1
    state.lastInput = normalizedInput
    state.inputHistory.push({ value: normalizedInput, at: now })
    state.inputHistory = state.inputHistory.filter((entry) => now - entry.at <= INPUT_WINDOW_MS)
    const uniqueInputsPerMinute = new Set(state.inputHistory.map((x) => x.value)).size
    if (uniqueInputsPerMinute > MAX_UNIQUE_INPUTS_PER_MIN) suspiciousHits += 1
  }

  state.lastRequestAt = now

  if (suspiciousHits >= 2) {
    state.blockedUntil = now + SUSPICIOUS_BLOCK_MS
    return { blocked: true as const }
  }

  return { blocked: false as const }
}

function normalizeLimit(remaining: number, totalLimit: number): ApiUsageInfo {
  return {
    remainingRequests: Math.max(remaining, 0),
    totalLimit: totalLimit === PREMIUM_LIMIT ? -1 : totalLimit,
  }
}

export function withUsage<T extends Record<string, unknown>>(payload: T, usage: ApiUsageInfo) {
  return { ...payload, ...usage }
}

export async function enforceUsageLimit(
  request: NextRequest,
  options?: {
    input?: string
    isPremium?: boolean
  },
): Promise<GuardResult> {
  const userId = request.headers.get("x-user-id")?.trim()
  if (!userId) {
    return {
      ok: false,
      response: NextResponse.json({ error: "Missing x-user-id header" }, { status: 400 }),
    }
  }

  const ip = getIpAddress(request)
  const key = `${userId}:${ip}`
  const state = getState(key)
  const suspiciousCheck = applySuspiciousSignals(state, options?.input)
  if (suspiciousCheck.blocked) {
    return { ok: false, response: buildSuspiciousResponse() }
  }

  const isPremium = options?.isPremium ?? false
  const totalLimit = isPremium ? PREMIUM_LIMIT : FREE_LIMIT

  const supabase = createServerClient()
  const today = getTodayIsoDate()
  const { data: existing, error: selectError } = await supabase
    .from("api_usage")
    .select("user_id, requests_count, last_reset")
    .eq("user_id", userId)
    .maybeSingle<UsageRow>()

  if (selectError) {
    return {
      ok: false,
      response: NextResponse.json({ error: "Unable to validate usage right now" }, { status: 500 }),
    }
  }

  let requestsCount = 0
  let lastReset = today

  if (!existing) {
    const { error: insertError } = await supabase.from("api_usage").insert({
      user_id: userId,
      requests_count: 1,
      last_reset: today,
    })

    if (insertError) {
      return {
        ok: false,
        response: NextResponse.json({ error: "Unable to initialize usage meter" }, { status: 500 }),
      }
    }

    const usage = normalizeLimit(totalLimit - 1, totalLimit)
    return { ok: true, usage, context: { key } }
  }

  requestsCount = existing.requests_count ?? 0
  lastReset = existing.last_reset

  if (lastReset !== today) {
    requestsCount = 0
    const { error: resetError } = await supabase
      .from("api_usage")
      .update({ requests_count: 0, last_reset: today })
      .eq("user_id", userId)

    if (resetError) {
      return {
        ok: false,
        response: NextResponse.json({ error: "Unable to reset usage meter" }, { status: 500 }),
      }
    }
  }

  if (!isPremium && requestsCount >= totalLimit) {
    return {
      ok: false,
      response: NextResponse.json(
        withUsage(
          {
            error: "Daily limit reached",
            upgradeMessage: "Upgrade to premium for unlimited requests.",
          },
          normalizeLimit(0, totalLimit),
        ),
        { status: 429 },
      ),
    }
  }

  const nextCount = requestsCount + 1
  const { error: updateError } = await supabase
    .from("api_usage")
    .update({ requests_count: nextCount, last_reset: today })
    .eq("user_id", userId)

  if (updateError) {
    return {
      ok: false,
      response: NextResponse.json({ error: "Unable to update usage meter" }, { status: 500 }),
    }
  }

  const usage = normalizeLimit(totalLimit - nextCount, totalLimit)
  return { ok: true, usage, context: { key } }
}

export function registerGuardFailure(context: GuardContext): NextResponse | null {
  const state = getState(context.key)
  const now = Date.now()

  if (now - state.lastFailureAt > FAILURE_WINDOW_MS) {
    state.rapidFailureCount = 0
  }

  state.lastFailureAt = now
  state.rapidFailureCount += 1

  if (state.rapidFailureCount > RAPID_FAILURE_THRESHOLD) {
    state.blockedUntil = now + SUSPICIOUS_BLOCK_MS
    return buildSuspiciousResponse()
  }

  return null
}
