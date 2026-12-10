'use client'

import { useEffect, useRef, useState, type FormEvent } from "react";
import { trackEvent } from "../../analytics";

export type LeadMode = "quote" | "partner" | "callback" | "write";

interface Props {
  mode: LeadMode | null;
  onClose: () => void;
}

export default function LeadModal({ mode, onClose }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [submitted, setSubmitted] = useState(false);
  const [callbackTiming, setCallbackTiming] = useState<"now" | "later">("now");

  useEffect(() => {
    const frame = requestAnimationFrame(() => setSubmitted(false));
    if (mode) dialog.current?.showModal();
    else dialog.current?.close();
    return () => cancelAnimationFrame(frame);
  }, [mode]);

  if (!mode) return null;

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    trackEvent("lead_submit", {
      mode: mode ?? "unknown",
      need: new FormData(event.currentTarget).get("need")?.toString() ?? "",
      callbackTiming: callbackTiming,
    })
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
            <span className="section-kicker">ICOM TELECOM / {mode === "callback" ? "ME FAIRE RAPPELER" : mode === "write" ? "NOUS ÉCRIRE" : mode === "quote" ? "DEMANDE DE DEVIS" : "PARTENARIAT"}</span>
            <h2 id="lead-modal-title">{mode === "callback" ? "Nos offres vous intéressent ?" : mode === "write" ? "Écrivons-nous." : mode === "quote" ? "Donnons forme à votre projet." : "Construisons l’avenir ensemble."}</h2>
            <p className="lead-intro">{mode === "callback" ? "Nos conseillers sont à votre disposition. Pour toutes demandes relatives aux suivis de commande ou à vos factures, n'hésitez pas à vous connecter à votre Espace Client. Vous pouvez être rappelé maintenant ou programmer un rappel à une date ultérieure." : mode === "write" ? "Décrivez votre demande et notre équipe vous répondra dans les meilleurs délais." : mode === "quote" ? "Décrivez vos besoins et nous vous orienterons vers la meilleure solution." : "Vous souhaitez distribuer ou intégrer les solutions Icom Telecom ? Parlons-en."}</p>
            <form className="lead-form" onSubmit={submit}>
              <label>Nom complet<input name="name" type="text" required placeholder="Votre nom" /></label>
              <label>Adresse e-mail<input name="email" type="email" required placeholder="nom@entreprise.tn" /></label>
              <label>Téléphone (format +33)<input name="phone" type="tel" required pattern="[+]33[0-9 ]{9,14}" title="Format attendu : +33 6 12 34 56 78" placeholder="+33 6 12 34 56 78" /></label>
              {mode === "callback" ? (
                <fieldset className="callback-options">
                  <legend>Quand souhaitez-vous être rappelé ?</legend>
                  <label><input type="radio" name="callbackTiming" value="now" checked={callbackTiming === "now"} onChange={() => setCallbackTiming("now")} />Être rappelé maintenant</label>
                  <label><input type="radio" name="callbackTiming" value="later" checked={callbackTiming === "later"} onChange={() => setCallbackTiming("later")} />Programmer un rappel</label>
                </fieldset>
              ) : (
                <label>Votre besoin
                <select name="need" defaultValue="">
                  <option value="" disabled>Sélectionnez une option</option>
                  {mode === "quote" ? <><option>Connexion mobile</option><option>Fibre pour domicile</option><option>Solution entreprise</option><option>Réseau multisite</option><option>Prospection & cold calls</option><option>Fourniture d’une sales team</option></> : mode === "write" ? <><option>Question sur une offre</option><option>Suivi de commande</option><option>Facturation</option><option>Autre demande</option></> : <><option>Devenir revendeur</option><option>Partenariat technologique</option><option>Collaboration commerciale</option><option>Autre partenariat</option></>}
                </select>
                </label>
              )}
              {mode === "callback" && callbackTiming === "later" && (
                <div className="callback-schedule">
                  <label>Date<input name="callbackDate" type="date" required /></label>
                  <label>Heure<input name="callbackTime" type="time" required /></label>
                </div>
              )}
              <label className="lead-message">Votre message<textarea name="message" rows={4} placeholder="Quelques détails sur votre projet" /></label>
              <button className="lead-submit" type="submit">{mode === "callback" ? "Demander un rappel" : mode === "write" ? "Envoyer mon message" : mode === "quote" ? "Envoyer ma demande de devis" : "Envoyer ma candidature"}</button>
            </form>
          </>
        )}
      </div>
    </dialog>
  );
}
