"use client"

import { useEffect } from "react"

export default function ScrollTop() {
  useEffect(() => {
    window.history.scrollRestoration = "manual"

    const scrollToTop = () => {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" })
    }

    scrollToTop()
    window.addEventListener("load", scrollToTop)
    window.addEventListener("pageshow", scrollToTop)

    return () => {
      window.removeEventListener("load", scrollToTop)
      window.removeEventListener("pageshow", scrollToTop)
    }
  }, [])

  return null
}
