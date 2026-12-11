'use client'

import { useEffect, useState } from 'react'
import { clearAnalyticsEvents } from './analytics'

const CONSENT_COOKIE = 'nodal_cookie_consent'

type Language = 'fr' | 'en'

const copy = {
  fr: {
    kicker: 'CONFIDENTIALITÉ & COOKIES',
    title: 'Choisissez l’utilisation des cookies.',
    text: 'Les cookies essentiels conservent votre choix et les préférences de base. Avec votre accord facultatif, nous pouvons collecter des informations sur votre appareil et, uniquement après autorisation de votre navigateur, votre position approximative afin de personnaliser votre expérience.',
    essentialLabel: 'Essentiels',
    essentialDetail: 'préférence de consentement',
    optionalLabel: 'Facultatifs',
    optionalDetail: 'langue, appareil, position approximative',
    reject: 'Refuser les cookies',
    accept: 'Accepter & entrer',
    location: 'La position n’est demandée qu’après l’autorisation de votre navigateur.',
  },
  en: {
    kicker: 'PRIVACY & COOKIES',
    title: 'Choose how we use cookies.',
    text: 'Essential cookies keep your consent choice and basic preferences. Optional consent allows us to collect device information and, only after your browser permission, approximate location for a tailored experience.',
    essentialLabel: 'Essential',
    essentialDetail: 'consent preference',
    optionalLabel: 'Optional',
    optionalDetail: 'locale, device details, approximate location',
    reject: 'Reject cookies',
    accept: 'Accept & enter',
    location: 'Location is never requested until your browser asks for permission.',
  },
} as const

function readConsent() {
  return document.cookie
    .split('; ')
    .find((item) => item.startsWith(`${CONSENT_COOKIE}=`))
    ?.split('=')[1]
}

function setConsentCookie(value: 'essential' | 'all') {
  document.cookie = `${CONSENT_COOKIE}=${value}; path=/; max-age=${60 * 60 * 24 * 365}; SameSite=Lax`
}

export default function CookieConsent() {
  const [open, setOpen] = useState(false)
  const [language, setLanguage] = useState<Language>('fr')
  const text = copy[language]

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      if (!readConsent()) {
        setOpen(true)
        document.body.style.overflow = 'hidden'
      }
    }, 0)
    return () => {
      window.clearTimeout(timeout)
      document.body.style.overflow = ''
    }
  }, [])

  function closeConsent(value: 'essential' | 'all') {
    setConsentCookie(value)
    document.documentElement.lang = language
    document.body.style.overflow = ''
    setOpen(false)
    window.dispatchEvent(new CustomEvent('icom-analytics-consent', { detail: value }))
  }

  function rejectCookies() {
    localStorage.removeItem('nodal_optional_data')
    clearAnalyticsEvents()
    closeConsent('essential')
  }

  function acceptAll() {
    closeConsent('all')

    const optionalData: Record<string, unknown> = {
      consentAt: new Date().toISOString(),
      locale: navigator.language,
      languages: [...navigator.languages],
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      screen: {
        width: window.screen.width,
        height: window.screen.height,
        colorDepth: window.screen.colorDepth,
      },
      device: {
        platform: navigator.platform,
        userAgent: navigator.userAgent,
      },
      page: window.location.href,
    }

    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          optionalData.location = {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            accuracyMeters: position.coords.accuracy,
          }
          localStorage.setItem('nodal_optional_data', JSON.stringify(optionalData))
        },
        () => {
          optionalData.location = 'permission denied or unavailable'
          localStorage.setItem('nodal_optional_data', JSON.stringify(optionalData))
        },
        { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 },
      )
    } else {
      optionalData.location = 'geolocation unavailable'
      localStorage.setItem('nodal_optional_data', JSON.stringify(optionalData))
    }
  }

  if (!open) return null

  return (
    <div className="cookie-gate" role="dialog" aria-modal="true" aria-labelledby="cookie-title">
      <div className="cookie-panel">
        <div className="cookie-header">
          <span className="cookie-kicker">{text.kicker}</span>
          <div className="cookie-language" aria-label="Language / Langue">
            <button type="button" className={language === 'fr' ? 'active' : ''} onClick={() => setLanguage('fr')}>FR</button>
            <button type="button" className={language === 'en' ? 'active' : ''} onClick={() => setLanguage('en')}>EN</button>
          </div>
        </div>
        <h2 id="cookie-title">{text.title}</h2>
        <p>{text.text}</p>
        <div className="cookie-details">
          <span><b>{text.essentialLabel}:</b> {text.essentialDetail}</span>
          <span><b>{text.optionalLabel}:</b> {text.optionalDetail}</span>
        </div>
        <div className="cookie-actions">
          <button type="button" className="cookie-essential" onClick={rejectCookies}>{text.reject}</button>
          <button type="button" className="cookie-accept" onClick={acceptAll}>{text.accept}</button>
        </div>
        <small>{text.location}</small>
      </div>
    </div>
  )
}
