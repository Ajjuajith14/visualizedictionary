import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

const WINDOW_MS = 60 * 1000
const MAX_PER_WINDOW = 10

declare global {
  // eslint-disable-next-line no-var
  var __ipRateLimitMap: Map<string, number[]> | undefined
}

function getRateLimitMap() {
  if (!globalThis.__ipRateLimitMap) {
    globalThis.__ipRateLimitMap = new Map<string, number[]>()
  }
  return globalThis.__ipRateLimitMap
}

function getIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for")
  if (forwarded) return forwarded.split(",")[0].trim()
  return request.headers.get("x-real-ip")?.trim() || "unknown"
}

export function middleware(request: NextRequest) {
  if (!request.nextUrl.pathname.startsWith("/api")) {
    return NextResponse.next()
  }

  const ip = getIp(request)
  const now = Date.now()
  const map = getRateLimitMap()
  const history = map.get(ip) ?? []
  const recent = history.filter((ts) => now - ts < WINDOW_MS)

  if (recent.length >= MAX_PER_WINDOW) {
    return NextResponse.json({ error: "Too many requests from this IP" }, { status: 429 })
  }

  recent.push(now)
  map.set(ip, recent)

  return NextResponse.next()
}

export const config = {
  matcher: ["/api/:path*"],
}
