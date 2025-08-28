"use client"

import { useCallback } from "react"

export function useGoogleAnalytics() {
  const trackEvent = useCallback((eventName: string, parameters?: Record<string, any>) => {
    if (typeof window !== "undefined" && window.gtag) {
      window.gtag("event", eventName, parameters)
    }
  }, [])

  const trackPageView = useCallback((url: string) => {
    if (typeof window !== "undefined" && window.gtag) {
      window.gtag("config", process.env.NEXT_PUBLIC_GA_ID , {
        page_path: url,
      })
    }
  }, [])

  const setUserId = useCallback((userId: string) => {
    if (typeof window !== "undefined" && window.gtag) {
      window.gtag("config", process.env.NEXT_PUBLIC_GA_ID , {
        user_id: userId,
      })
    }
  }, [])

  return {
    trackEvent,
    trackPageView,
    setUserId,
  }
}
