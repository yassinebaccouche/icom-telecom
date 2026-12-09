'use client'

import { useEffect, useRef, useState, type FormEvent } from "react";

export type LeadMode = "quote" | "partner";

interface Props {
  mode: LeadMode | null;
  onClose: () => void;
}

export default function LeadModal({ mode, onClose }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setSubmitted(false);
    if (mode) dialog.current?.showModal();
    else dialog.current?.close();
  }, [mode]);

  if (!mode) return null;

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <dialog
      ref={dialog}
      className="lead-modal"
      onClose={onClose}
      onClick={(event) => event.target === event.currentTarget && onClose()}
      aria-labelledby="lead-modal-title"
    >
      <div className="lead-modal-panel">
        <button className="lead-modal-close" type="button" onClick={onClose} aria-label="Fermer">×</button>
        {submitted ? (
          <div className="lead-success">
            <span className="lead-success-mark">✓</span>
            <span className="section-kicker">DEMANDE ENREGISTRÉE</span>
            <h2>Merci pour votre confiance.</h2>
            <p>Notre équipe vous recontactera dans les meilleurs délais.</p>
            <button type="button" className="lead-submit" onClick={onClose}>Fermer</button>
          </div>
        ) : (
          <>
            <span className="section-kicker">ICOM TELECOM / {mode === "quote" ? "DEMANDE DE DEVIS" : "PARTENARIAT"}</span>
            <h2 id="lead-modal-title">{mode === "quote" ? "Donnons forme à votre projet." : "Construisons l’avenir ensemble."}</h2>
            <p className="lead-intro">{mode === "quote" ? "Décrivez vos besoins et nous vous orienterons vers la meilleure solution." : "Vous souhaitez distribuer ou intégrer les solutions Icom Telecom ? Parlons-en."}</p>
            <form className="lead-form" onSubmit={submit}>
              <label>Nom complet<input name="name" type="text" required placeholder="Votre nom" /></label>
              <label>Adresse e-mail<input name="email" type="email" required placeholder="nom@entreprise.tn" /></label>
              <label>Téléphone<input name="phone" type="tel" required placeholder="+216 ..." /></label>
              <label>Votre besoin
                <select name="need" defaultValue="">
                  <option value="" disabled>Sélectionnez une option</option>
                  {mode === "quote" ? <><option>Connexion mobile</option><option>Fibre pour domicile</option><option>Solution entreprise</option><option>Réseau multisite</option><option>Prospection & cold calls</option><option>Fourniture d’une sales team</option></> : <><option>Devenir revendeur</option><option>Partenariat technologique</option><option>Collaboration commerciale</option><option>Autre partenariat</option></>}
                </select>
              </label>
              <label className="lead-message">Votre message<textarea name="message" rows={4} placeholder="Quelques détails sur votre projet" /></label>
              <button className="lead-submit" type="submit">{mode === "quote" ? "Envoyer ma demande de devis" : "Envoyer ma candidature"}</button>
            </form>
          </>
        )}
      </div>
    </dialog>
  );
}
