'use client'

import { useState, type FormEvent } from "react"
import Link from "next/link"
import Image from "next/image"
import { trackEvent } from "../analytics"
import "../contact.css"

export default function CallbackPage() {
  const [submitted, setSubmitted] = useState(false)

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    trackEvent("lead_submit", {
      mode: "callback",
      need: "Me faire rappeler",
      solution: form.get("solution")?.toString() ?? "",
    })
    setSubmitted(true)
  }

  return (
    <main className="contact-page">
      <header className="contact-header">
        <Link className="contact-brand" href="/">
          <Image src="/images/icom-logo.jpg" alt="" width={34} height={34} priority />
          Icom Telecom<sup>®</sup>
        </Link>
        <nav aria-label="Navigation rappel">
          <Link href="/#services">Solutions</Link>
          <Link href="/#network">Notre réseau</Link>
          <Link href="/#support">Assistance</Link>
        </nav>
        <Link className="contact-back" href="/">Retour au site ↑</Link>
      </header>

      <section className="contact-hero">
        <div>
          <span>RAPPEL / ICOM TELECOM</span>
          <h1>Être rappelé par <em>un conseiller.</em></h1>
          <p>Indiquez votre numéro et le moment où vous souhaitez être rappelé. Nous vous recontactons rapidement.</p>
        </div>
        <aside>
          <span>UN CONSEILLER À VOTRE ÉCOUTE</span>
          <strong>+33 1 23 45 67 89</strong>
          <small>Du lundi au vendredi, hors jours fériés</small>
          <a href="tel:+33123456789">Appeler maintenant ↗</a>
        </aside>
      </section>

      <section className="contact-layout callback-layout">
        <div className="contact-form-wrap">
          {submitted ? (
            <div className="contact-success" aria-live="polite">
              <span>✓</span>
              <small>RAPPEL DEMANDÉ</small>
              <h2>Votre demande est enregistrée.</h2>
              <p>Notre équipe vous recontactera dans les meilleurs délais.</p>
              <Link href="/">Revenir à l’accueil</Link>
            </div>
          ) : (
            <form className="contact-form callback-form" onSubmit={submit}>
              <fieldset>
                <legend><span>1</span> Vos informations pour être rappelé</legend>
                <p>Quelques informations suffisent pour organiser votre rappel.</p>

                <label>Prénom *<input name="firstName" required placeholder="Votre prénom" /></label>
                <label>Nom *<input name="lastName" required placeholder="Votre nom" /></label>
                <label>Téléphone * (format +33)<input name="phone" required type="tel" pattern="[+]33[0-9 ]{9,14}" title="Format attendu : +33 6 12 34 56 78" placeholder="+33 6 12 34 56 78" /></label>
                <label>E-mail (facultatif)<input name="email" type="email" placeholder="nom@entreprise.fr" /></label>
                <label>Solution concernée *
                  <select name="solution" required defaultValue="">
                    <option value="" disabled>Sélectionnez une solution</option>
                    <option>Téléphonie mobile 5G</option>
                    <option>Fibre très haut débit</option>
                    <option>Téléphonie fixe</option>
                    <option>Réseaux d’entreprise</option>
                    <option>Cybersécurité</option>
                    <option>Cloud & infrastructure</option>
                    <option>Marque blanche</option>
                    <option>Autre demande</option>
                  </select>
                </label>
                <label>Moment préféré
                  <select name="preferredTime" defaultValue="Le plus tôt possible">
                    <option>Le plus tôt possible</option>
                    <option>Le matin</option>
                    <option>Dans l’après-midi</option>
                    <option>En soirée</option>
                  </select>
                </label>
                <label>Commentaire (facultatif)<textarea name="message" rows={4} placeholder="Précisez votre besoin…" /></label>
                <label className="contact-consent">
                  <input name="consent" type="checkbox" required />
                  <span>J’accepte que Icom Telecom utilise ces informations pour me rappeler.</span>
                </label>
                <div className="contact-form-actions">
                  <span>* Champs obligatoires</span>
                  <button type="submit">Demander un rappel →</button>
                </div>
              </fieldset>
            </form>
          )}
        </div>
      </section>

      <footer className="contact-footer">
        <span>© 2026 Icom Telecom. Tous droits réservés.</span>
        <Link href="/">Retour à l’accueil</Link>
      </footer>
    </main>
  )
}
