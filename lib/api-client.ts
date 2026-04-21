"use client"

import { getOrCreateUid } from "@/lib/client-uid"

export async function apiFetch(input: RequestInfo | URL, init?: RequestInit) {
  const headers = new Headers(init?.headers)
  headers.set("x-user-id", getOrCreateUid())

  return fetch(input, {
    ...init,
    headers,
  })
}
