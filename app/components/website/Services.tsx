import Image from "next/image";
import type { Service } from "./data";
import { services } from "./data";
import { Arrow } from "./ui";
import type { LeadMode } from "./LeadModal";

interface Props { selected: Service; setSelected: (service: Service) => void; openLead: (mode: LeadMode) => void }

const offerVisuals: Record<Service, { src: string; alt: string; label: string }> = {
  Mobile: {
    src: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1400&q=88",
    alt: "Une personne utilisant son téléphone dans un environnement connecté",
    label: "MOBILE / CONNECTÉ PARTOUT",
  },
  Home: {
    src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=88",
    alt: "Maison moderne avec une connexion pensée pour toute la famille",
    label: "DOMICILE / UNE CONNEXION POUR TOUS",
  },
  Business: {
    src: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=88",
    alt: "Equipe travaillant dans un espace professionnel moderne",
    label: "ENTREPRISE / ÉQUIPES ET SITES",
  },
};

const solutionCards = [
  {
    service: "Mobile" as Service,
    title: "Téléphonie mobile",
    items: ["Forfaits mobile & smartphone", "Slicing 5G+", "Gestion de flotte"],
    src: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=88",
    alt: "Utilisateur professionnel connecté sur son smartphone",
  },
  {
    service: "Home" as Service,
    title: "Internet très haut débit",
    items: ["Fibre FTTH & FTTO", "Box 4G - Box 5G", "Réseau Wi-Fi"],
    src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=88",
    alt: "Bâtiment professionnel connecté",
  },
  {
    service: "Business" as Service,
    title: "Téléphonie fixe",
    items: ["Téléphonie IP", "Téléphonie SIP", "Convergence fixe-mobile"],
    src: "https://images.unsplash.com/photo-1525182008055-f88b95ff7980?auto=format&fit=crop&w=900&q=88",
    alt: "Equipe professionnelle en réunion",
  },
  {
    service: "Business" as Service,
    title: "Réseaux d’entreprise",
    items: ["IP VPN", "SD-WAN", "VPN Ethernet"],
    src: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=88",
    alt: "Infrastructure réseau professionnelle",
  },
  {
    service: "Business" as Service,
    title: "Cybersécurité",
    items: ["Sécurité des terminaux", "Sécurité des réseaux", "Protection du Cloud"],
    src: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=900&q=88",
    alt: "Sécurité informatique professionnelle",
  },
  {
    service: "Business" as Service,
    title: "Cloud computing",
    items: ["Datacenter virtuel", "Hébergement sécurisé", "Sauvegarde & continuité"],
    src: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=900&q=88",
    alt: "Serveurs cloud professionnels",
  },
];

export default function Services({ selected, setSelected, openLead }: Props) {
  return (
    <section id="services" className="services-section site-container" data-analytics-section="services">
      <div className="section-kicker" data-reveal="left"><span>02 / VOTRE CONNEXION</span><span>UN RÉSEAU. PLUSIEURS POSSIBILITÉS.</span></div>
      <div className="section-title-row" data-reveal="right">
        <h2>Toutes nos solutions<br /><span>entreprises.</span></h2>
        <p>Une offre claire, des services adaptés et un accompagnement pour connecter votre activité.</p>
      </div>
      <div className="solution-grid" data-reveal>
        {solutionCards.map((card, index) => (
          <article key={card.title} className="solution-card">
            <div className="solution-media">
              <Image src={card.src} alt={card.alt} fill sizes="(max-width: 700px) calc(100vw - 40px), (max-width: 1000px) 50vw, 33vw" />
              <span>0{index + 1}</span>
            </div>
            <div className="solution-copy">
              <h3>{card.title}</h3>
              <ul>{card.items.map((item) => <li key={item}>{item}</li>)}</ul>
              <button
                type="button"
                data-analytics="service_select"
                data-analytics-label={card.service}
                onClick={() => {
                  setSelected(card.service);
                  document.getElementById("service-details")?.scrollIntoView({ behavior: "smooth", block: "center" });
                }}
              >
                Voir les solutions <Arrow />
              </button>
            </div>
          </article>
        ))}
      </div>
      <div className="service-detail" id="service-details" data-reveal>
        <div className="service-panel" id="service-panel" role="tabpanel" aria-labelledby={`service-${selected}`} key={selected}>
          <div className="service-panel-media">
            <Image src={offerVisuals[selected].src} alt={offerVisuals[selected].alt} fill sizes="(max-width: 700px) calc(100vw - 40px), 50vw" />
            <div className="service-panel-media-shade" />
            <span>{offerVisuals[selected].label}</span>
          </div>
          <div className="service-panel-copy">
            <span className="section-kicker">{services[selected].tag}</span>
            <h3>{services[selected].title}</h3>
            <p>{services[selected].text}</p>
            <ul>{services[selected].features.map((feature) => <li key={feature}><span>✓</span>{feature}</li>)}</ul>
            <button className="solid-link" data-analytics="quote_open" data-analytics-label={selected} onClick={() => openLead("quote")}>Demander un devis <Arrow /></button>
          </div>
        </div>
      </div>
    </section>
  );
}
