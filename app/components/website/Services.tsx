import { useState } from "react";
import Image from "next/image";
import { Arrow } from "./ui";
import type { LeadMode } from "./LeadModal";

interface Props { openLead: (mode: LeadMode) => void }

const solutionCards = [
  {
    title: "Téléphonie mobile",
    items: ["Forfaits mobile & smartphone", "Slicing 5G+", "Gestion de flotte"],
    src: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=88",
    alt: "Utilisateur professionnel connecté sur son smartphone",
    tag: "MOBILE / CONNECTÉ PARTOUT",
    detailTitle: "Votre monde,\npartout.",
    detailText: "Reliez vos équipes mobiles avec des forfaits adaptés, une gestion centralisée et une connectivité 5G pensée pour les usages professionnels.",
    detailLabel: "MOBILE / 5G ENTREPRISE",
  },
  {
    title: "Internet très haut débit",
    items: ["Fibre FTTH & FTTO", "Box 4G - Box 5G", "Réseau Wi-Fi"],
    src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=88",
    alt: "Bâtiment professionnel connecté",
    tag: "INTERNET / TRÈS HAUT DÉBIT",
    detailTitle: "Une connexion\nqui ne ralentit pas.",
    detailText: "Choisissez une solution Fibre ou 5G adaptée à votre site, avec des options de continuité et un réseau Wi-Fi pensé pour vos équipes.",
    detailLabel: "FIBRE / BOX 5G / WIFI",
  },
  {
    title: "Téléphonie fixe",
    items: ["Téléphonie IP", "Téléphonie SIP", "Convergence fixe-mobile"],
    src: "https://images.unsplash.com/photo-1525182008055-f88b95ff7980?auto=format&fit=crop&w=900&q=88",
    alt: "Equipe professionnelle en réunion",
    tag: "TÉLÉPHONIE / FIXE & COLLABORATION",
    detailTitle: "Des équipes\ntoujours joignables.",
    detailText: "Modernisez votre téléphonie avec la VoIP, la téléphonie SIP et la convergence fixe-mobile pour rester disponible partout.",
    detailLabel: "VOIP / SIP / CONVERGENCE",
  },
  {
    title: "Réseaux d’entreprise",
    items: ["IP VPN", "SD-WAN", "VPN Ethernet"],
    src: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=88",
    alt: "Infrastructure réseau professionnelle",
    tag: "RÉSEAUX / INTERCONNEXION",
    detailTitle: "Tous vos sites,\nun seul réseau.",
    detailText: "Interconnectez vos bureaux et vos équipes avec des architectures sécurisées, évolutives et adaptées à vos flux professionnels.",
    detailLabel: "IP VPN / SD-WAN / ETHERNET",
  },
  {
    title: "Cybersécurité",
    items: ["Sécurité des terminaux", "Sécurité des réseaux", "Protection du Cloud"],
    src: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=900&q=88",
    alt: "Sécurité informatique professionnelle",
    tag: "CYBERSÉCURITÉ / PROTECTION",
    detailTitle: "Protégez ce qui\nfait avancer votre activité.",
    detailText: "Sécurisez les terminaux, les réseaux et les accès Cloud avec une approche pensée pour réduire les risques au quotidien.",
    detailLabel: "TERMINAUX / RÉSEAUX / CLOUD",
  },
  {
    title: "Cloud computing",
    items: ["Datacenter virtuel", "Hébergement sécurisé", "Sauvegarde & continuité"],
    src: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=900&q=88",
    alt: "Serveurs cloud professionnels",
    tag: "CLOUD / INFRASTRUCTURE IT",
    detailTitle: "Votre infrastructure,\nplus agile.",
    detailText: "Modernisez vos outils avec un datacenter virtuel, un hébergement sécurisé et des solutions de continuité adaptées à votre activité.",
    detailLabel: "DATACENTER / HÉBERGEMENT / SAUVEGARDE",
  },
  {
    title: "Marque blanche",
    items: ["Votre marque", "Services télécoms Icom", "Déploiement partenaire"],
    src: "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=900&q=88",
    alt: "Partenaires professionnels travaillant autour d'une stratégie de marque",
    tag: "MARQUE BLANCHE / WHITE LABEL",
    detailTitle: "Votre marque.\nNotre savoir-faire.",
    detailText: "Nous proposons une option de marque blanche pour les partenaires qui souhaitent distribuer des services télécoms sous leur propre identité, avec le support et l’infrastructure Icom Telecom.",
    detailLabel: "WHITE LABEL / PARTENARIAT / DISTRIBUTION",
  },
];

export default function Services({ openLead }: Props) {
  const [selectedSolution, setSelectedSolution] = useState(0);
  const detail = solutionCards[selectedSolution];

  return (
    <section id="services" className="services-section site-container" data-analytics-section="services">
      <div className="section-kicker" data-reveal="left"><span>02 / VOTRE CONNEXION</span><span>UN RÉSEAU. PLUSIEURS POSSIBILITÉS.</span></div>
      <div className="section-title-row" data-reveal="right">
        <h2>Toutes nos solutions<br /><span>entreprises.</span></h2>
        <p>Une offre claire, des services adaptés et un accompagnement pour connecter votre activité.</p>
      </div>
      <div className="solution-grid" data-reveal>
        {solutionCards.map((card, index) => (
          <article key={card.title} className={`solution-card${selectedSolution === index ? " is-selected" : ""}`}>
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
                data-analytics-label={card.title}
                aria-pressed={selectedSolution === index}
                onClick={() => {
                  setSelectedSolution(index);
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
        <div className="service-panel" id="service-panel" role="tabpanel" aria-labelledby="solution-detail-title" key={selectedSolution}>
          <div className="service-panel-media">
            <Image src={detail.src} alt={detail.alt} fill sizes="(max-width: 700px) calc(100vw - 40px), 50vw" />
            <div className="service-panel-media-shade" />
            <span>{detail.detailLabel}</span>
          </div>
          <div className="service-panel-copy">
            <span className="section-kicker">{detail.tag}</span>
            <h3 id="solution-detail-title">{detail.detailTitle}</h3>
            <p>{detail.detailText}</p>
            <ul>{detail.items.map((feature) => <li key={feature}><span>✓</span>{feature}</li>)}</ul>
            <button className="solid-link" data-analytics="quote_open" data-analytics-label={detail.title} onClick={() => openLead("quote")}>Demander un devis <Arrow /></button>
          </div>
        </div>
      </div>
    </section>
  );
}
