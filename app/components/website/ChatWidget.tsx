'use client'

import { useState } from "react";
import { Arrow } from "./ui";

const questions = [
  ["Quels services propose Icom Telecom ?", "Icom Telecom propose des solutions mobiles 5G, la fibre pour les foyers et la connectivité professionnelle pour les entreprises."],
  ["La fibre est-elle disponible chez moi ?", "La disponibilité dépend de votre adresse. Consultez la section « Trouvons votre connexion » pour choisir votre besoin, puis vérifiez l’éligibilité auprès du service commercial."],
  ["Puis-je garder mon numéro ?", "Dans la plupart des cas, oui. Le transfert reste soumis aux conditions de votre opérateur actuel et à la validation du dossier."],
  ["Comment contacter un conseiller ?", "Vous pouvez nous appeler, laisser une demande de rappel ou utiliser vos coordonnées locales. Un conseiller pourra étudier votre besoin."],
];

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Array<{ role: "bot" | "user"; text: string }>>([
    { role: "bot", text: "Bonjour ! Comment puis-je vous aider ?" },
  ]);

  const ask = (question: string, answer: string) => {
    setMessages((current) => [...current, { role: "user", text: question }, { role: "bot", text: answer }]);
  };

  return (
    <div className="chat-widget" aria-label="Assistant Icom Telecom">
      {open && (
        <section className="chat-panel" role="dialog" aria-label="Assistant en ligne">
          <header className="chat-header">
            <div>
              <span className="chat-status"><i /> EN LIGNE</span>
              <h2>Assistant Icom Telecom</h2>
            </div>
            <button type="button" className="chat-close" onClick={() => setOpen(false)} aria-label="Fermer le chat">×</button>
          </header>
          <div className="chat-messages" aria-live="polite">
            {messages.map((message, index) => (
              <div key={`${message.role}-${index}`} className={`chat-message chat-message-${message.role}`}>
                {message.text}
              </div>
            ))}
          </div>
          <div className="chat-questions" aria-label="Questions prédéfinies">
            {questions.map(([question, answer]) => (
              <button key={question} type="button" onClick={() => ask(question, answer)}>
                {question}<Arrow />
              </button>
            ))}
          </div>
        </section>
      )}
      <button
        type="button"
        className={`chat-launcher${open ? " is-open" : ""}`}
        onClick={() => setOpen((current) => !current)}
        aria-expanded={open}
        aria-label={open ? "Fermer l’assistant" : "Ouvrir l’assistant Icom Telecom"}
      >
        {open ? <span aria-hidden="true">×</span> : <><span className="chat-launcher-icon" aria-hidden="true"><i /><i /><i /></span><span>ASSISTANCE</span></>}
      </button>
    </div>
  );
}
