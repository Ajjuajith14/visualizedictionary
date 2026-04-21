"use client"

const UID_KEY = "uid"

export function getOrCreateUid(): string {
  if (typeof window === "undefined") {
    return crypto.randomUUID()
  }

  const existing = window.localStorage.getItem(UID_KEY)
  if (existing) return existing

  const created = crypto.randomUUID()
  window.localStorage.setItem(UID_KEY, created)
  return created
}
