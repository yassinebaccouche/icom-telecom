'use client'

import { useEffect, useState } from "react"
import { hasAnalyticsConsent, trackEvent } from "./analytics"

const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID

export default function AnalyticsClient() {
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    const updateConsent = () => setEnabled(hasAnalyticsConsent())
    updateConsent()
    window.addEventListener("icom-analytics-consent", updateConsent)
    return () => window.removeEventListener("icom-analytics-consent", updateConsent)
  }, [])

  useEffect(() => {
    if (!enabled) return

    window.dataLayer = window.dataLayer ?? []
    window.gtag = (...args: unknown[]) => window.dataLayer?.push(args)

    if (GA_ID && !document.querySelector(`script[data-ga-id="${GA_ID}"]`)) {
      const script = document.createElement("script")
      script.async = true
      script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`
      script.dataset.gaId = GA_ID
      document.head.appendChild(script)
    }

    if (GA_ID) {
      window.gtag("js", new Date())
      window.gtag("config", GA_ID, {
        anonymize_ip: true,
        allow_google_signals: false,
        send_page_view: false,
      })
    }

    trackEvent("page_view", {
      page_title: document.title,
      page_location: window.location.href,
      page_path: window.location.pathname,
    })

    const clickHandler = (event: MouseEvent) => {
      const target = (event.target as HTMLElement).closest<HTMLElement>("[data-analytics]")
      if (!target) return
      trackEvent(target.dataset.analytics ?? "interaction", {
        label: target.dataset.analyticsLabel ?? "",
        page_path: window.location.pathname,
      })
    }

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          const section = (entry.target as HTMLElement).dataset.analyticsSection
          if (section) trackEvent("section_view", { section })
          sectionObserver.unobserve(entry.target)
        })
      },
      { threshold: 0.35 },
    )

    document.querySelectorAll<HTMLElement>("[data-analytics-section]").forEach((section) => {
      sectionObserver.observe(section)
    })
    document.addEventListener("click", clickHandler)

    return () => {
      sectionObserver.disconnect()
      document.removeEventListener("click", clickHandler)
    }
  }, [enabled])

  return null
}
