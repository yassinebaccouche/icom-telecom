'use client'

import { useState, type FormEvent, type MouseEvent } from "react"
import Link from "next/link"
import Image from "next/image"
import { trackEvent } from "./analytics"
import "./contact.css"

type Step = 1 | 2 | 3

const requestTypes = ["Demander un devis", "Devenir partenaire"]

const frenchCities = [
  "Paris", "Marseille", "Lyon", "Toulouse", "Nice", "Nantes", "Montpellier",
  "Strasbourg", "Bordeaux", "Lille", "Rennes", "Reims", "Le Havre", "Saint-Étienne",
  "Toulon", "Grenoble", "Dijon", "Angers", "Nîmes", "Villeurbanne", "Saint-Denis",
  "Le Mans", "Aix-en-Provence", "Clermont-Ferrand", "Brest", "Tours", "Amiens",
  "Limoges", "Annecy", "Boulogne-Billancourt", "Perpignan", "Besançon", "Orléans",
  "Rouen", "Saint-Paul", "Montreuil", "Caen", "Nancy", "Argenteuil", "Mulhouse",
  "Roubaix", "Tourcoing", "Nanterre", "Vitry-sur-Seine", "Créteil", "Poitiers",
  "Avignon", "Colombes", "Aubervilliers", "Dunkerque", "Aulnay-sous-Bois",
  "Asnières-sur-Seine", "Versailles", "Courbevoie", "Cherbourg-en-Cotentin",
  "Rueil-Malmaison", "Pau", "Champigny-sur-Marne", "Saint-Maur-des-Fossés",
  "Antibes", "Béziers", "Calais", "Saint-Nazaire", "Cannes", "Évry-Courcouronnes",
]

const solutions = [
  "Téléphonie mobile",
  "Internet très haut débit",
  "Téléphonie fixe",
  "Réseaux d’entreprise",
  "Cybersécurité",
  "Cloud & infrastructure",
  "Marque blanche",
]

export default function ContactPage() {
  const [step, setStep] = useState<Step>(1)
  const [submitted, setSubmitted] = useState(false)
  const [requestType, setRequestType] = useState("")

  const next = (event: MouseEvent<HTMLButtonElement>) => {
    if (event.currentTarget.form?.reportValidity()) {
      setStep((current) => Math.min(3, current + 1) as Step)
    }
  }
  const back = () => setStep((current) => Math.max(1, current - 1) as Step)

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    trackEvent("lead_submit", {
      mode: "contact_page",
      need: form.get("requestType")?.toString() ?? "",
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
        <nav aria-label="Navigation contact">
          <Link href="/#services">Solutions</Link>
          <Link href="/#network">Notre réseau</Link>
          <Link href="/#support">Assistance</Link>
        </nav>
        <Link className="contact-back" href="/">Retour au site ↑</Link>
      </header>

      <section className="contact-hero">
        <div>
          <span>CONTACT / ICOM TELECOM</span>
          <h1>Vous souhaitez obtenir des informations <em>sur nos offres ?</em></h1>
          <p>Envoyez-nous votre demande. Notre équipe vous recontactera par téléphone dans les plus brefs délais.</p>
        </div>
        <aside>
          <span>UN CONSEILLER À VOTRE ÉCOUTE</span>
          <strong>+33 1 23 45 67 89</strong>
          <small>Du lundi au vendredi, hors jours fériés</small>
          <a href="tel:+33123456789">Appeler maintenant ↗</a>
        </aside>
      </section>

      <section className="contact-layout">
        <div className="contact-steps" aria-label="Étapes du formulaire">
          {[
            ["1", "Votre entreprise"],
            ["2", "Coordonnées professionnelles"],
            ["3", "Votre demande"],
          ].map(([number, label], index) => (
            <button
              key={number}
              type="button"
              className={step === index + 1 ? "is-current" : step > index + 1 ? "is-complete" : ""}
              onClick={() => setStep((index + 1) as Step)}
              aria-current={step === index + 1 ? "step" : undefined}
            >
              <span>{number}</span>{label}
            </button>
          ))}
        </div>

        <div className="contact-form-wrap">
          {submitted ? (
            <div className="contact-success" aria-live="polite">
              <span>✓</span>
              <small>DEMANDE ENREGISTRÉE</small>
              <h2>Merci pour votre confiance.</h2>
              <p>Notre équipe vous recontactera dans les meilleurs délais.</p>
              <Link href="/">Revenir à l’accueil</Link>
            </div>
          ) : (
            <form className="contact-form" onSubmit={submit}>
              {step === 1 && (
                <fieldset>
                  <legend><span>1</span> Votre entreprise</legend>
                  <p>Renseignez les informations légales de votre entreprise pour préparer votre demande.</p>
                  <label>Raison sociale *<input name="company" required placeholder="Nom de votre entreprise" /></label>
                  <label>Numéro SIRENE *<input name="siren" required inputMode="numeric" pattern="[0-9]{9}" maxLength={9} placeholder="9 chiffres" /></label>
                  <label>Adresse de l’entreprise *<input name="address" required placeholder="Adresse professionnelle" /></label>
                  <label>Code postal *<input name="postalCode" required inputMode="numeric" placeholder="Ex. 1000" /></label>
                  <label>Taille de l’entreprise
                    <select name="companySize" defaultValue="">
                      <option value="" disabled>Sélectionnez une taille</option>
                      <option>1 à 10 collaborateurs</option>
                      <option>11 à 50 collaborateurs</option>
                      <option>51 à 250 collaborateurs</option>
                      <option>Plus de 250 collaborateurs</option>
                    </select>
                  </label>
                  <label>Ville * 
                    <select name="city" required defaultValue="">
                      <option value="" disabled>Sélectionnez une ville</option>
                      {frenchCities.map((city) => <option key={city}>{city}</option>)}
                    </select>
                  </label>
                  <label>Activité<input name="activity" placeholder="Votre secteur d’activité" /></label>
                  <div className="contact-form-actions">
                    <span>* Champs obligatoires</span>
                    <button type="button" onClick={next}>Valider cette étape →</button>
                  </div>
                </fieldset>
              )}

              {step === 2 && (
                <fieldset>
                  <legend><span>2</span> Coordonnées professionnelles</legend>
                  <p>Indiquez les coordonnées du contact professionnel qui suit votre dossier.</p>
                  <label>Nom du contact *<input name="lastName" required placeholder="Nom" /></label>
                  <label>Prénom du contact *<input name="firstName" required placeholder="Prénom" /></label>
                  <label>Fonction *<input name="jobTitle" required placeholder="Ex. Directeur informatique" /></label>
                  <label>E-mail professionnel *<input name="email" required type="email" placeholder="nom@entreprise.tn" /></label>
                  <label>Téléphone professionnel * (format +33)<input name="phone" required type="tel" pattern="[+]33[0-9 ]{9,14}" title="Format attendu : +33 6 12 34 56 78" placeholder="+33 6 12 34 56 78" /></label>
                  <label>Site web de l’entreprise (facultatif)<input name="website" type="url" placeholder="https://..." /></label>
                  <div className="contact-form-actions">
                    <button type="button" className="contact-back-step" onClick={back}>← Revenir</button>
                    <button type="button" onClick={next}>Valider cette étape →</button>
                  </div>
                </fieldset>
              )}

              {step === 3 && (
                <fieldset>
                  <legend><span>3</span> Votre besoin professionnel</legend>
                  <p>Choisissez votre objectif, puis précisez la solution qui vous intéresse.</p>
                  <label>Type de demande *
                    <select name="requestType" required value={requestType} onChange={(event) => setRequestType(event.target.value)}>
                      <option value="" disabled>Sélectionnez une option</option>
                      {requestTypes.map((type) => <option key={type}>{type}</option>)}
                    </select>
                  </label>
                  {requestType === "Demander un devis" && (
                    <label>Solution souhaitée *
                      <select name="solution" required defaultValue="">
                        <option value="" disabled>Sélectionnez une solution</option>
                        {solutions.map((solution) => <option key={solution}>{solution}</option>)}
                      </select>
                    </label>
                  )}
                  {requestType === "Devenir partenaire" && (
                    <label>Type de partenariat *
                      <select name="solution" required defaultValue="">
                        <option value="" disabled>Sélectionnez un partenariat</option>
                        <option>Revendeur télécom</option>
                        <option>Partenaire technologique</option>
                        <option>Partenaire commercial</option>
                        <option>Marque blanche / White label</option>
                        <option>Autre partenariat</option>
                      </select>
                    </label>
                  )}
                  <label>Votre commentaire * 
                    <textarea name="message" required rows={6} placeholder="Quelques détails sur votre projet…" />
                  </label>
                  <label className="contact-consent">
                    <input name="consent" type="checkbox" required />
                    <span>J’accepte que Icom Telecom utilise ces informations pour traiter ma demande et me recontacter.</span>
                  </label>
                  <div className="contact-form-actions">
                    <button type="button" className="contact-back-step" onClick={back}>← Revenir</button>
                    <button type="submit">Envoyer ma demande →</button>
                  </div>
                </fieldset>
              )}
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
