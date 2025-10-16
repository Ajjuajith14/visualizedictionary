import type { MetadataRoute } from "next"

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://visualizedictionary.com"

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/admin/", "/private/", "/_next/", "/debug/", "/auth/callback", "/auth/reset"],
      },
      // Allow AI crawlers for better discoverability
      {
        userAgent: "GPTBot",
        allow: ["/", "/learn", "/example", "/about"],
        disallow: ["/api/", "/admin/", "/private/", "/profile"],
      },
      {
        userAgent: "ChatGPT-User",
        allow: ["/", "/learn", "/example", "/about"],
        disallow: ["/api/", "/admin/", "/private/", "/profile"],
      },
      {
        userAgent: "CCBot",
        allow: ["/", "/learn", "/example", "/about"],
        disallow: ["/api/", "/admin/", "/private/", "/profile"],
      },
      {
        userAgent: "anthropic-ai",
        allow: ["/", "/learn", "/example", "/about"],
        disallow: ["/api/", "/admin/", "/private/", "/profile"],
      },
      {
        userAgent: "Claude-Web",
        allow: ["/", "/learn", "/example", "/about"],
        disallow: ["/api/", "/admin/", "/private/", "/profile"],
      },
      // Block bad bots
      {
        userAgent: ["AhrefsBot", "SemrushBot", "DotBot", "MJ12bot", "BLEXBot"],
        disallow: "/",
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  }
}
