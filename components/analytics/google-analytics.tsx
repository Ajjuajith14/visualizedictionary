"use client"

import { useEffect } from "react"
import Script from "next/script"

declare global {
  interface Window {
    dataLayer: any[]
    gtag: (...args: any[]) => void
  }
}

export function GoogleAnalytics() {
  const gaId = process.env.NEXT_PUBLIC_GA_ID || "G-8XF4CXQKLF"

  useEffect(() => {
    // Initialize Google Analytics when component mounts
    if (typeof window !== "undefined" && gaId) {
      console.log("Google Analytics initialized with ID:", gaId)
    }
  }, [gaId])

  // Don't load in development unless explicitly enabled
  if (process.env.NODE_ENV === "development" && !process.env.NEXT_PUBLIC_ENABLE_GA_DEV) {
    return null
  }

  if (!gaId) {
    console.warn("Google Analytics ID not found. Please add NEXT_PUBLIC_GA_ID to your environment variables.")
    return null
  }

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
      <Script
        id="google-analytics"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${gaId}');
          `,
        }}
      />
    </>
  )
}
