'use client'

import { useEffect, useMemo, useState } from "react"
import Link from "next/link"
import {
  clearAnalyticsEvents,
  getAnalyticsEvents,
  getAnalyticsSummary,
  type AnalyticsEvent,
} from "./analytics"
import "./analytics.css"

const eventLabels: Record<string, string> = {
  page_view: "Pages vues",
  section_view: "Sections vues",
  service_select: "Offres sélectionnées",
  quote_open: "Demandes de devis",
  lead_submit: "Formulaires envoyés",
  faq_open: "FAQ ouvertes",
  chat_open: "Assistant ouvert",
  chat_question: "Questions assistant",
  story_chapter: "Chapitres histoire",
  footer_replay: "Expérience rejouée",
}

export default function AnalyticsDashboard() {
  const [events, setEvents] = useState<AnalyticsEvent[]>([])
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const refresh = () => {
      setEvents(getAnalyticsEvents())
      setReady(true)
    }
    const timeout = window.setTimeout(refresh, 0)
    window.addEventListener("icom-analytics-event", refresh)
    window.addEventListener("icom-analytics-clear", refresh)
    return () => {
      window.clearTimeout(timeout)
      window.removeEventListener("icom-analytics-event", refresh)
      window.removeEventListener("icom-analytics-clear", refresh)
    }
  }, [])

  const summary = useMemo(() => getAnalyticsSummary(events), [events])
  const topEvents = Object.entries(summary.eventTotals)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 6)
  const maxService = Math.max(...Object.values(summary.serviceInterest), 1)
  const gaConfigured = Boolean(process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID)

  return (
    <main className="analytics-dashboard">
      <header className="analytics-header">
        <Link className="analytics-brand" href="/">
          <span>I</span> Icom Telecom
        </Link>
        <div>
          <span className="analytics-status"><i /> {gaConfigured ? "GA4 connecté" : "Mode local"}</span>
          <Link href="/">Retour au site ↑</Link>
        </div>
      </header>

      <section className="analytics-hero">
        <span>ANALYTICS / ICOM TELECOM</span>
        <h1>Comprendre ce qui<br /><em>compte vraiment.</em></h1>
        <p>Vue locale des interactions enregistrées après acceptation des cookies. Les données restent dans ce navigateur.</p>
      </section>

      <section className="analytics-kpis" aria-label="Indicateurs principaux">
        <article><span>SESSIONS</span><strong>{summary.sessions}</strong><small>Visites uniques locales</small></article>
        <article><span>ÉVÉNEMENTS</span><strong>{summary.events}</strong><small>Interactions enregistrées</small></article>
        <article><span>PAGES VUES</span><strong>{summary.pageViews}</strong><small>Chargements suivis</small></article>
        <article><span>CONVERSIONS</span><strong>{summary.conversions}</strong><small>Devis & formulaires</small></article>
      </section>

      <section className="analytics-grid">
        <article className="analytics-panel analytics-events">
          <div className="analytics-panel-head">
            <div><span>ACTIVITÉ</span><h2>Événements les plus fréquents</h2></div>
            <small>{ready ? `${events.length} événements` : "Chargement…"}</small>
          </div>
          {topEvents.length ? (
            <div className="analytics-bars">
              {topEvents.map(([name, count]) => (
                <div key={name}>
                  <span>{eventLabels[name] ?? name}</span>
                  <div><i style={{ width: `${Math.max(8, (count / topEvents[0][1]) * 100)}%` }} /></div>
                  <strong>{count}</strong>
                </div>
              ))}
            </div>
          ) : (
            <div className="analytics-empty"><strong>Aucune donnée pour l&apos;instant.</strong><span>Explorez le site après avoir accepté les cookies pour commencer à suivre les interactions.</span></div>
          )}
        </article>

        <article className="analytics-panel">
          <div className="analytics-panel-head">
            <div><span>INTÉRÊT</span><h2>Offres sélectionnées</h2></div>
          </div>
          {Object.keys(summary.serviceInterest).length ? (
            <div className="analytics-services">
              {Object.entries(summary.serviceInterest).map(([label, count]) => (
                <div key={label}>
                  <span>{label}</span>
                  <div><i style={{ width: `${(count / maxService) * 100}%` }} /></div>
                  <strong>{count}</strong>
                </div>
              ))}
            </div>
          ) : (
            <div className="analytics-empty compact"><strong>Aucun choix enregistré.</strong><span>Les sélections Mobile, Domicile et Entreprise apparaîtront ici.</span></div>
          )}
        </article>
      </section>

      <section className="analytics-panel analytics-recent">
        <div className="analytics-panel-head">
          <div><span>ACTUALITÉ</span><h2>Dernières interactions</h2></div>
          <button type="button" onClick={clearAnalyticsEvents}>Effacer les données locales</button>
        </div>
        {events.length ? (
          <div className="analytics-table">
            {[...events].reverse().slice(0, 10).map((event) => (
              <div key={event.id}>
                <span>{eventLabels[event.name] ?? event.name}</span>
                <small>{event.params.label ? String(event.params.label) : event.params.section ? String(event.params.section) : "Interaction"}</small>
                <time>{new Date(event.timestamp).toLocaleString("fr-FR")}</time>
              </div>
            ))}
          </div>
        ) : (
          <div className="analytics-empty compact"><strong>Aucune interaction récente.</strong><span>Les nouvelles interactions apparaîtront ici en temps réel.</span></div>
        )}
      </section>
    </main>
  )
}
