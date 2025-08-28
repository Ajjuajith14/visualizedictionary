// Google Analytics utility functions
export class GoogleAnalytics {
  private static isEnabled(): boolean {
    return typeof window !== "undefined" && process.env.NEXT_PUBLIC_GA_ID !== undefined
  }

  // Track word searches
  static trackWordSearch(word: string, resultFound: boolean) {
    if (!this.isEnabled()) return

    window.gtag("event", "search", {
      search_term: word.toLowerCase(),
      result_found: resultFound,
      event_category: "engagement",
      event_label: "word_search",
    })
  }

  // Track user authentication
  static trackUserAuth(action: "login" | "signup" | "logout", method?: string) {
    if (!this.isEnabled()) return

    window.gtag("event", action, {
      method: method || "unknown",
      event_category: "user",
      event_label: "authentication",
    })
  }

  // Track subscription events
  static trackSubscription(action: "upgrade_modal_open" | "upgrade_attempt" | "upgrade_success") {
    if (!this.isEnabled()) return

    window.gtag("event", "purchase_intent", {
      action,
      event_category: "ecommerce",
      event_label: "subscription",
    })
  }

  // Track feature usage
  static trackFeatureUsage(feature: "favorites" | "history" | "feedback" | "contact") {
    if (!this.isEnabled()) return

    window.gtag("event", "feature_use", {
      feature_name: feature,
      event_category: "engagement",
      event_label: "feature_usage",
    })
  }

  // Track errors
  static trackError(error: string, context?: string) {
    if (!this.isEnabled()) return

    window.gtag("event", "exception", {
      description: error,
      fatal: false,
      context: context || "unknown",
    })
  }

  // Track page views manually
  static trackPageView(url: string, title?: string) {
    if (!this.isEnabled()) return

    window.gtag("config", process.env.NEXT_PUBLIC_GA_ID!, {
      page_path: url,
      page_title: title,
    })
  }

  // Set user properties
  static setUserProperties(properties: Record<string, any>) {
    if (!this.isEnabled()) return

    window.gtag("config", process.env.NEXT_PUBLIC_GA_ID!, {
      custom_map: properties,
    })
  }
}
