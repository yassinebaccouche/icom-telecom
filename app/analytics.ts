'use client'

export type AnalyticsEvent = {
  id: string
  name: string
  timestamp: string
  sessionId: string
  params: Record<string, string | number | boolean>
}

const CONSENT_COOKIE = 'nodal_cookie_consent'
const EVENTS_KEY = 'icom_analytics_events'
const SESSION_KEY = 'icom_analytics_session'
const MAX_EVENTS = 1000

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
  }
}

function readConsent() {
  return document.cookie
    .split('; ')
    .find((item) => item.startsWith(`${CONSENT_COOKIE}=`))
    ?.split('=')[1]
}

function getSessionId() {
  let sessionId = sessionStorage.getItem(SESSION_KEY)
  if (!sessionId) {
    sessionId = crypto.randomUUID()
    sessionStorage.setItem(SESSION_KEY, sessionId)
  }
  return sessionId
}

export function hasAnalyticsConsent() {
  return readConsent() === 'all'
}

export function trackEvent(
  name: string,
  params: Record<string, string | number | boolean> = {},
) {
  if (!hasAnalyticsConsent()) return

  const event: AnalyticsEvent = {
    id: crypto.randomUUID(),
    name,
    timestamp: new Date().toISOString(),
    sessionId: getSessionId(),
    params,
  }

  try {
    const events = getAnalyticsEvents()
    events.push(event)
    localStorage.setItem(EVENTS_KEY, JSON.stringify(events.slice(-MAX_EVENTS)))
  } catch (error) {
    console.warn('Analytics local storage unavailable.', error)
  }

  window.gtag?.('event', name, {
    ...params,
    session_id: event.sessionId,
  })
  window.dispatchEvent(new CustomEvent('icom-analytics-event', { detail: event }))
}

export function getAnalyticsEvents(): AnalyticsEvent[] {
  try {
    const value = localStorage.getItem(EVENTS_KEY)
    return value ? (JSON.parse(value) as AnalyticsEvent[]) : []
  } catch {
    return []
  }
}

export function clearAnalyticsEvents() {
  localStorage.removeItem(EVENTS_KEY)
  window.dispatchEvent(new Event('icom-analytics-clear'))
}

export function getAnalyticsSummary(events = getAnalyticsEvents()) {
  const sessions = new Set(events.map((event) => event.sessionId))
  const pageViews = events.filter((event) => event.name === 'page_view')
  const conversions = events.filter((event) =>
    ['lead_submit', 'quote_open'].includes(event.name),
  )
  const serviceInterest = events
    .filter((event) => event.name === 'service_select')
    .reduce<Record<string, number>>((totals, event) => {
      const label = String(event.params.label ?? 'Autre')
      totals[label] = (totals[label] ?? 0) + 1
      return totals
    }, {})
  const eventTotals = events.reduce<Record<string, number>>((totals, event) => {
    totals[event.name] = (totals[event.name] ?? 0) + 1
    return totals
  }, {})

  return {
    sessions: sessions.size,
    events: events.length,
    pageViews: pageViews.length,
    conversions: conversions.length,
    serviceInterest,
    eventTotals,
  }
}
