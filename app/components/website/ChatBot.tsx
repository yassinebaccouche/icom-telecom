"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Arrow } from "./ui";
import { trackEvent } from "../../analytics";

type ChatAction = {
  label: string;
  href: string;
};

type ChatMessage = {
  id: number;
  role: "bot" | "user";
  text: string;
  actions?: ChatAction[];
};

type Intent =
  | "greeting"
  | "fiber"
  | "mobile"
  | "business"
  | "partner"
  | "cloud"
  | "security"
  | "availability"
  | "number"
  | "quote"
  | "callback"
  | "thanks"
  | "help";

type Reply = {
  text: string;
  intent: Intent;
  suggestions: string[];
  actions?: ChatAction[];
};

const initialMessages: ChatMessage[] = [
  {
    id: 1,
    role: "bot",
    text: "Bonjour ! Je suis l’assistant Icom Telecom. Dites-moi votre besoin : mobile, fibre, entreprise, partenariat ou assistance.",
  },
];

const suggestions = [
  "J’ai besoin d’une connexion pour mon entreprise",
  "La fibre est-elle disponible chez moi ?",
  "Je cherche une offre mobile",
  "Je veux devenir partenaire",
];

const intentPatterns: Record<Intent, RegExp[]> = {
  greeting: [/\b(bonjour|salut|hello|hey|coucou)\b/i],
  fiber: [/\b(fibre|ftth|ftto|internet|wifi|wi-fi|domicile|maison|streaming)\b/i],
  mobile: [/\b(mobile|5g|forfait|smartphone|sim|roaming|itinerance)\b/i],
  business: [/\b(entreprise|pro|professionnel|bureau|equipe|equipes|multisite|vpn|sd[- ]?wan|reseau)\b/i],
  partner: [/\b(partenaire|partnership|revendeur|revendre|marque blanche|white label|distribuer)\b/i],
  cloud: [/\b(cloud|datacenter|hebergement|serveur|sauvegarde|infrastructure it)\b/i],
  security: [/\b(cyber|cybersecurite|securite|ransomware|protection|pare-feu)\b/i],
  availability: [/\b(disponible|disponibilite|eligible|adresse|zone|deploiement)\b/i],
  number: [/\b(garder|conserver|conservation|numero|portabilite)\b/i],
  quote: [/\b(devis|tarif|prix|cout|coût|budget|abonnement|offre|combien)\b/i],
  callback: [/\b(rappeler|rappel|appeler|appel|telephone|conseiller)\b/i],
  thanks: [/\b(merci|super|parfait|top)\b/i],
  help: [/\b(aide|aider|question|besoin|probleme|support)\b/i],
};

function normalize(text: string) {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

function detectIntent(text: string, previousIntent: Intent): Intent {
  const normalized = normalize(text);
  const scores = Object.entries(intentPatterns).map(([intent, patterns]) => ({
    intent: intent as Intent,
    score: patterns.reduce(
      (total, pattern) => total + (pattern.test(normalized) ? 1 : 0),
      0,
    ),
  }));

  const best = scores.reduce((current, candidate) =>
    candidate.score > current.score ? candidate : current,
  );

  if (best.score > 0) return best.intent;
  if (/^(oui|ok|d accord|ca m interesse|cela m interesse|je veux)/i.test(normalized)) {
    return previousIntent;
  }
  return "help";
}

function buildReply(text: string, previousIntent: Intent): Reply {
  const intent = detectIntent(text, previousIntent);

  const replies: Record<Intent, Reply> = {
    greeting: {
      text: "Bonjour ! Quel est votre besoin principal aujourd’hui ?",
      intent,
      suggestions: ["Une offre pour mon entreprise", "La fibre à domicile", "Une offre mobile"],
    },
    fiber: {
      text: "La fibre est idéale pour le télétravail, le streaming et plusieurs appareils. Pour connaître les solutions disponibles, nous devons vérifier votre adresse.",
      intent,
      suggestions: ["Vérifier la disponibilité", "Comparer avec la 5G", "Demander un devis"],
      actions: [{ label: "Vérifier mon adresse", href: "/contact" }],
    },
    mobile: {
      text: "Pour une offre mobile, je vous conseille de préciser vos usages : volume de données, nombre de lignes et besoin de 5G. Nous pouvons vous orienter vers la formule adaptée.",
      intent,
      suggestions: ["Une seule ligne", "Plusieurs lignes pro", "Conserver mon numéro"],
      actions: [{ label: "Voir les offres mobiles", href: "/contact" }],
    },
    business: {
      text: "Pour une entreprise, nous pouvons réunir mobile, fibre, réseaux multisites, cybersécurité et cloud dans un seul accompagnement. Quel est votre priorité ?",
      intent,
      suggestions: ["Relier plusieurs sites", "Sécuriser mon entreprise", "Équiper mes équipes"],
      actions: [{ label: "Parler à un conseiller", href: "/contact" }],
    },
    partner: {
      text: "Notre offre partenaire peut convenir aux revendeurs, partenaires technologiques et entreprises souhaitant distribuer des services sous leur marque.",
      intent,
      suggestions: ["Revendeur télécom", "Marque blanche", "Partenariat technologique"],
      actions: [{ label: "Présenter mon projet", href: "/contact" }],
    },
    cloud: {
      text: "Pour le cloud, nous pouvons étudier un datacenter virtuel, un hébergement sécurisé ou une stratégie de sauvegarde et de continuité.",
      intent,
      suggestions: ["Sauvegarde", "Hébergement sécurisé", "Continuité d’activité"],
      actions: [{ label: "Évaluer mon besoin", href: "/contact" }],
    },
    security: {
      text: "La cybersécurité peut couvrir les terminaux, les réseaux et les accès cloud. Nous pouvons d’abord identifier les risques et les usages à protéger.",
      intent,
      suggestions: ["Sécuriser mes bureaux", "Protéger mes équipes mobiles", "Auditer mon réseau"],
      actions: [{ label: "Demander une étude", href: "/contact" }],
    },
    availability: {
      text: "La disponibilité dépend de votre adresse et du type de logement ou de site. Indiquez votre adresse dans le formulaire pour obtenir une vérification précise.",
      intent,
      suggestions: ["Fibre à domicile", "Fibre pour entreprise", "5G professionnelle"],
      actions: [{ label: "Vérifier mon adresse", href: "/contact" }],
    },
    number: {
      text: "La conservation de votre numéro est généralement possible lors d’un changement d’opérateur. Les délais et conditions dépendent de votre opérateur actuel.",
      intent,
      suggestions: ["Changer d’opérateur", "Conserver mon numéro", "Ajouter une ligne"],
      actions: [{ label: "Voir les options mobiles", href: "/contact" }],
    },
    quote: {
      text: "Je peux vous orienter vers la bonne demande. Précisez si vous cherchez une offre pour votre domicile, votre entreprise ou un partenariat.",
      intent,
      suggestions: ["Devis domicile", "Devis entreprise", "Devenir partenaire"],
      actions: [{ label: "Demander un devis", href: "/contact" }],
    },
    callback: {
      text: "Vous pouvez demander un rappel via notre formulaire ou appeler directement notre équipe.",
      intent,
      suggestions: ["Demander un rappel", "Une question sur une offre", "Suivi de commande"],
      actions: [
        { label: "Demander un rappel", href: "/callback" },
        { label: "Appeler le +33 1 23 45 67 89", href: "tel:+33123456789" },
      ],
    },
    thanks: {
      text: "Avec plaisir ! Si vous souhaitez avancer, je peux vous orienter vers le bon formulaire.",
      intent,
      suggestions: ["Demander un devis", "Parler à un conseiller", "Voir les solutions"],
      actions: [{ label: "Continuer ma demande", href: "/contact" }],
    },
    help: {
      text: "Je peux vous aider à choisir une solution. Votre besoin concerne-t-il votre domicile, votre entreprise ou un partenariat ?",
      intent,
      suggestions: ["Mon domicile", "Mon entreprise", "Un partenariat"],
    },
  };

  return replies[intent];
}

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [input, setInput] = useState("");
  const [suggestedQuestions, setSuggestedQuestions] = useState(suggestions);
  const [typing, setTyping] = useState(false);
  const [lastIntent, setLastIntent] = useState<Intent>("help");
  const messageList = useRef<HTMLDivElement>(null);
  const nextId = useRef(2);
  const replyTimer = useRef<number | null>(null);

  useEffect(() => {
    messageList.current?.scrollTo({
      top: messageList.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, typing]);

  useEffect(() => () => {
    if (replyTimer.current) window.clearTimeout(replyTimer.current);
  }, []);

  function toggleChat() {
    setOpen((current) => {
      const next = !current;
      if (next) trackEvent("chat_open");
      return next;
    });
  }

  function sendQuestion(question: string) {
    const trimmed = question.trim();
    if (!trimmed || typing) return;

    const userMessage: ChatMessage = {
      id: nextId.current++,
      role: "user",
      text: trimmed,
    };
    setMessages((current) => [...current, userMessage]);
    setInput("");
    setTyping(true);
    trackEvent("chat_question", { question: trimmed });

    replyTimer.current = window.setTimeout(() => {
      const reply = buildReply(trimmed, lastIntent);
      setLastIntent(reply.intent);
      setSuggestedQuestions(reply.suggestions);
      setMessages((current) => [
        ...current,
        {
          id: nextId.current++,
          role: "bot",
          text: reply.text,
          actions: reply.actions,
        },
      ]);
      setTyping(false);
    }, 450);
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    sendQuestion(input);
  }

  return (
    <aside className="chat-widget" aria-label="Assistant Icom Telecom">
      {open && (
        <section className="chat-panel" aria-label="Conversation avec l’assistant">
          <header className="chat-header">
            <div>
              <span className="chat-status"><i /> SERVICE ICOM EN LIGNE</span>
              <h2>Bonjour, comment puis-je vous aider ?</h2>
            </div>
            <button className="chat-close" type="button" onClick={toggleChat} aria-label="Fermer l’assistant">×</button>
          </header>

          <div className="chat-messages" ref={messageList} aria-live="polite">
            {messages.map((message) => (
              <div key={message.id} className={`chat-message chat-message-${message.role}`}>
                <p>{message.text}</p>
                {message.actions && (
                  <div className="chat-message-actions">
                    {message.actions.map((action) => (
                      <a key={action.href + action.label} href={action.href}>
                        {action.label} <Arrow />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {typing && (
              <div className="chat-message chat-message-bot chat-typing" aria-label="L’assistant écrit">
                <i /><i /><i />
              </div>
            )}
          </div>

          <div className="chat-composer">
            <div className="chat-questions" aria-label="Questions suggérées">
              {suggestedQuestions.map((question) => (
                <button type="button" key={question} onClick={() => sendQuestion(question)} disabled={typing}>
                  {question} <Arrow />
                </button>
              ))}
            </div>
            <form className="chat-form" onSubmit={submit}>
              <label htmlFor="chat-message">Votre message</label>
              <div>
                <input
                  id="chat-message"
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  placeholder="Ex. J’ai besoin de fibre pour mon entreprise"
                  autoComplete="off"
                  disabled={typing}
                />
                <button type="submit" disabled={!input.trim() || typing} aria-label="Envoyer le message">↑</button>
              </div>
            </form>
          </div>
        </section>
      )}

      <button
        className={`chat-launcher${open ? " is-open" : ""}`}
        type="button"
        onClick={toggleChat}
        aria-expanded={open}
        aria-label={open ? "Fermer l’assistant" : "Ouvrir l’assistant Icom Telecom"}
      >
        <span className="chat-launcher-icon" aria-hidden="true"><i /><i /><i /></span>
        <span>{open ? "×" : "Assistant Icom"}</span>
      </button>
    </aside>
  );
}
