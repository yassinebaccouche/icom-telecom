'use client'

import { useEffect, useRef, useState, type CSSProperties } from "react";
import "./website.css";

type Service = "Mobile" | "Home" | "Business";
const services: Record<
  Service,
  { tag: string; title: string; text: string; features: string[]; detail: string }
> = {
  Mobile: {
    tag: "VOTRE MONDE. AU CREUX DE LA MAIN.",
    title: "La vie avance.\nAvancez avec elle.",
    text: "Des trajets du matin aux moments précieux à partager. Une connexion mobile qui vous accompagne partout.",
    features: ["Connexion prête pour la 5G", "Options de données adaptées", "Conservez votre numéro"],
    detail:
      "Une offre mobile est idéale pour rester connecté en déplacement. Renseignez-vous sur les volumes de données, les appareils compatibles, l’itinérance et la disponibilité locale.",
  },
  Home: {
    tag: "PLUS DE PLACE POUR CE QUI COMPTE.",
    title: "À la maison, sans\nralentissement.",
    text: "Vos soirées cinéma. Vos grandes idées. Vos prochaines parties. Réunissez tous vos usages avec une connectivité fibre pensée pour les foyers actifs.",
    features: ["Fibre optique", "Options Wi-Fi pour toute la maison", "Pensée pour plusieurs appareils"],
    detail:
      "La fibre est idéale pour le streaming, les jeux et le télétravail. Les débits disponibles, l’installation et les options Wi-Fi dépendent de votre adresse.",
  },
  Business: {
    tag: "VOTRE AMBITION. CONNECTÉE.",
    title: "Conçue pour la façon\ndont vous travaillez.",
    text: "Reliez vos équipes, vos lieux et vos projets. Une connectivité flexible qui évolue avec votre entreprise.",
    features: ["Options de connectivité dédiée", "Équipes et sites interconnectés", "Solutions évolutives"],
    detail:
      "La connectivité professionnelle accompagne les équipes, les bureaux et les sites multiples. Accès dédié, réseau administré et continuité peuvent être adaptés à vos besoins.",
  },
};
const faqs = [
  [
    "Que peut relier Icom Telecom ?",
    "Découvrez nos solutions mobiles pour vos déplacements, la fibre pour votre domicile et les réseaux professionnels pour votre entreprise.",
  ],
  [
    "Puis-je garder mon numéro mobile ?",
    "Le transfert de numéro est généralement possible lors d’un changement d’opérateur. Les modalités dépendent de votre opérateur actuel et de votre zone. Vérifiez les délais avant de changer.",
  ],
  [
    "Comment savoir si la fibre est disponible ?",
    "La disponibilité dépend de votre adresse et de votre logement. Une vérification précise est nécessaire avant toute installation. Cette maquette ne propose pas de test d’éligibilité en temps réel.",
  ],
  [
    "Icom Telecom propose-t-il des solutions professionnelles ?",
    "Notre offre professionnelle couvre la connectivité dédiée, les réseaux multisites et les équipes interconnectées. Consultez l’onglet Entreprises pour découvrir ces usages.",
  ],
];

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d={diagonal ? "M6 18 18 6M6 6h12v12" : "M4 12h15m-6-6 6 6-6 6"}
        stroke="currentColor"
        strokeWidth="1.4"
      />
    </svg>
  );
}
function Icon({ kind }: { kind: Service }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
      {kind === "Mobile" ? (
        <>
          <rect x="12" y="4" width="16" height="32" rx="4" />
          <path d="M17 8h6m-5 23h4M5 13a18 18 0 0 0 0 14m30-14a18 18 0 0 1 0 14" />
        </>
      ) : kind === "Home" ? (
        <>
          <path d="m5 18 15-13 15 13M9 15v20h22V15M16 35V24h8v11" />
          <path d="M13 18a11 11 0 0 1 14 0m-11 4a6 6 0 0 1 8 0" />
        </>
      ) : (
        <>
          <rect x="5" y="15" width="12" height="20" />
          <rect x="23" y="5" width="12" height="30" />
          <path d="M9 21h4m-4 6h4M27 11h4m-4 6h4m-4 6h4m-4 6h4M17 25h6" />
        </>
      )}
    </svg>
  );
}
function Globe() {
  return (
    <div className="network-globe" aria-hidden="true">
      <div className="globe-halo" />
      <svg viewBox="0 0 600 600" fill="none">
        <defs>
          <radialGradient id="globe-fill">
            <stop stopColor="#0a2f50" />
            <stop offset="1" stopColor="#030c1b" />
          </radialGradient>
          <clipPath id="globe-clip">
            <circle cx="300" cy="300" r="220" />
          </clipPath>
          <linearGradient id="arc">
            <stop stopColor="#61ceff" stopOpacity="0" />
            <stop offset=".5" stopColor="#61ceff" />
            <stop offset="1" stopColor="#61ceff" stopOpacity=".1" />
          </linearGradient>
        </defs>
        <circle cx="300" cy="300" r="220" fill="url(#globe-fill)" stroke="#174b71" />
        <g clipPath="url(#globe-clip)" stroke="#1e547d" strokeWidth=".7" opacity=".65">
          {[45, 90, 140, 185].map((r) => (
            <ellipse key={r} cx="300" cy="300" rx={r} ry="220" />
          ))}
          {[-150, -90, 0, 90, 150].map((y, i) => (
            <ellipse
              key={y}
              cx="300"
              cy={300 + y}
              rx={Math.sqrt(220 ** 2 - y ** 2)}
              ry={20 + i * 3}
            />
          ))}
          <path d="M80 300h440M300 80v440" />
          {Array.from({ length: 220 }, (_, i) => {
            const a = i * 2.39996;
            const r = Math.sqrt(i / 220) * 215;
            const cx = Number((300 + Math.cos(a) * r).toFixed(3));
            const cy = Number((300 + Math.sin(a) * r).toFixed(3));
            return (
              <circle
                key={i}
                cx={cx}
                cy={cy}
                r={i % 7 === 0 ? 2 : 1}
                fill={i % 7 === 0 ? "#6ccfff" : "#24608a"}
                stroke="none"
              />
            );
          })}
        </g>
        <g stroke="url(#arc)" strokeWidth="1.5">
          <path d="M157 348Q230 40 430 225M157 348Q390 100 430 225M200 181Q490 240 360 453M200 181Q90 340 360 453M157 348Q330 260 360 453" />
        </g>
        {[
          [157, 348],
          [430, 225],
          [200, 181],
          [360, 453],
          [300, 292],
        ].map(([x, y], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r="10" stroke="#5ccaff" opacity=".25" />
            <circle cx={x} cy={y} r="3" fill="#a3eaff" />
          </g>
        ))}
        <circle cx="300" cy="300" r="245" stroke="#285070" strokeDasharray="1 10" opacity=".6" />
        <path d="M300 42v18m0 480v18M42 300h18m480 0h18" stroke="#5ea1cb" />
      </svg>
      <span className="globe-tag globe-tag-one">
        <i /> LES PERSONNES
      </span>
      <span className="globe-tag globe-tag-two">
        <i /> LES LIEUX
      </span>
      <span className="globe-tag globe-tag-three">
        <i /> LES POSSIBILITÉS
      </span>
    </div>
  );
}

export default function Website({ onReplay }: { onReplay: () => void }) {
  const [selected, setSelected] = useState<Service>("Mobile");
  const [audience, setAudience] = useState<Service | null>(null);
  const businessSection = useRef<HTMLElement>(null);
  const [businessLight, setBusinessLight] = useState(false);
  const [businessReveal, setBusinessReveal] = useState(0);

  useEffect(() => {
    const section = businessSection.current;
    if (!section) return;

    let frame = 0;
    const updateReveal = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = section.getBoundingClientRect();
        const start = window.innerHeight * 1.02;
        const end = window.innerHeight * 0.28;
        const rawProgress = Math.max(0, Math.min(1, (start - rect.top) / (start - end)));
        const progress = rawProgress * rawProgress * (3 - 2 * rawProgress);
        setBusinessReveal(progress);
        setBusinessLight(progress > 0.06);
      });
    };

    updateReveal();
    window.addEventListener("scroll", updateReveal, { passive: true });
    window.addEventListener("resize", updateReveal);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateReveal);
      window.removeEventListener("resize", updateReveal);
    };
  }, []);
  useEffect(() => {
    const elements = document.querySelectorAll("[data-reveal]");
    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-revealed"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -8%" },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);
  const choose = (service: Service) => {
    setAudience(service);
    document.getElementById("find-your-fit")?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  };
  return (
    <div
      className={`telecom-site${businessLight ? " is-light" : ""}`}
      id="connectivity"
      style={{ "--light-radius": `${businessReveal * 150}%` } as CSSProperties}
    >
      <nav className="site-nav" aria-label="Navigation du site">
        <a href="#connectivity" className="site-brand">
          <span className="site-brand-mark">I</span>Icom Telecom<sup>®</sup>
        </a>
        <div className="site-links">
          <a href="#services">La connectivité</a>
          <a href="#network">Notre réseau</a>
          <a href="#business">Pour les entreprises</a>
          <a href="#support">Assistance</a>
        </div>
        <a className="site-nav-cta" href="#find-your-fit">
          Trouver votre connexion <Arrow diagonal />
        </a>
      </nav>

      <section className="site-intro site-container">
        <div className="section-kicker" data-reveal>
          <span>01 / UN MONDE PLUS CONNECTÉ</span>
          <span>VOICI Icom Telecom</span>
        </div>
        <div className="intro-grid">
          <h2>
            Un monde immense.
            <br />
            <span>Plus proche que jamais.</span>
          </h2>
          <div>
            <p>
              Certaines connexions changent une journée.
              <br />
              La bonne peut tout changer.
            </p>
            <p className="muted-copy">
              Nous rapprochons les personnes, les foyers et les entreprises de ce qui compte.
              Grâce à des réseaux performants, à une technologie attentive et à la conviction
              qu’une connexion doit ouvrir de nouveaux horizons.
            </p>
            <a className="text-link" href="#services">
              Trouver votre univers <Arrow />
            </a>
          </div>
        </div>
        <div className="principles-strip">
          <span><i /> HUMAIN AVANT TOUT</span>
          <span><i /> CONÇU POUR LES POSSIBILITÉS</span>
          <span><i /> CONNECTÉ PAR NATURE</span>
        </div>
      </section>

      <section id="services" className="services-section site-container">
        <div className="section-kicker">
          <span>02 / VOTRE CONNEXION</span>
          <span>UN RÉSEAU. PLUSIEURS POSSIBILITÉS.</span>
        </div>
        <div className="section-title-row" data-reveal>
          <h2>
            Pensé pour votre
            <br />
            <span>façon d’être connecté.</span>
          </h2>
          <p>
            Chez vous. En déplacement. En avance sur demain.
            <br />
            Il existe une connexion Icom Telecom faite pour vous.
          </p>
        </div>
        <div className="service-cards">
          {(Object.keys(services) as Service[]).map((kind, index) => (
            <button
              key={kind}
              className={`service-card service-${kind.toLowerCase()}`}
              onClick={() => {
                setSelected(kind);
                document.getElementById("service-details")?.scrollIntoView({ behavior: "smooth", block: "center" });
              }}
            >
              <div className="service-card-top"><span>0{index + 1} / {kind === "Mobile" ? "MOBILE" : kind === "Home" ? "DOMICILE" : "ENTREPRISE"}</span><Arrow diagonal /></div>
              <div className="service-art">
                <Icon kind={kind} />
                <div className="art-ring ring-1" />
                <div className="art-ring ring-2" />
                <div className="art-ring ring-3" />
              </div>
              <h3>{kind === "Mobile" ? "La liberté, partout." : kind === "Home" ? "Plus proche de chez vous." : "Votre prochain grand projet."}</h3>
              <p>{kind === "Mobile" ? "Emportez votre monde avec vous." : kind === "Home" ? "Plus de vie. Moins d’attente." : "Les grandes entreprises commencent connectées."}</p>
              <span className="service-explore">Découvrir {kind === "Mobile" ? "le mobile" : kind === "Home" ? "la fibre" : "l’offre entreprise"} <Arrow /></span>
            </button>
          ))}
        </div>
        <div className="service-detail" id="service-details">
          <div className="service-tabs" role="tablist" aria-label="Offres de connectivité">
            {(Object.keys(services) as Service[]).map((kind) => (
              <button key={kind} id={`tab-${kind}`} role="tab" aria-selected={selected === kind} aria-controls="service-panel" onClick={() => setSelected(kind)}>
                {kind === "Mobile" ? "Mobile 5G" : kind === "Home" ? "Fibre domestique" : "Entreprises"}<span>↗</span>
              </button>
            ))}
          </div>
          <div className="service-panel" id="service-panel" role="tabpanel" aria-labelledby={`tab-${selected}`} key={selected}>
            <div><span className="section-kicker">{services[selected].tag}</span><h3>{services[selected].title}</h3></div>
            <div>
              <p>{services[selected].text}</p>
              <ul>{services[selected].features.map((feature) => <li key={feature}><span>↗</span>{feature}</li>)}</ul>
              <button className="solid-link" onClick={() => choose(selected)}>Trouver ma connexion {selected === "Mobile" ? "mobile" : selected === "Home" ? "domicile" : "professionnelle"} <Arrow /></button>
            </div>
          </div>
        </div>
      </section>

      <section id="network" className="network-section">
        <div className="site-container network-layout">
          <div className="network-copy">
            <span className="section-kicker">03 / LE RÉSEAU QUI SE CACHE DERRIÈRE</span>
            <h2>Invisible.<br />Jusqu’à rendre<br /><span>tout possible.</span></h2>
            <p> Derrière chaque « allô », chaque progrès, chaque moment partagé : un monde de connexions qui fonctionne comme un tout.</p>
            <p className="muted-copy">Notre vision rassemble la fibre, le mobile et une infrastructure intelligente. Pour vous laisser vous concentrer sur l’essentiel : ce que vous voulez faire.</p>
            <a className="text-link" href="#find-your-fit">Explorer les possibilités <Arrow /></a>
          </div>
          <div className="globe-container">
            <Globe />
            <div className="network-caption"><span>UN ÉCOSYSTÈME CONNECTÉ</span><span>VISUALISATION RÉSEAU / ILLUSTRATIVE</span></div>
          </div>
        </div>
        <div className="network-pillars site-container">
          <div><span>01</span><div><h3>Conçu pour performer.</h3><p>Une infrastructure puissante pour un monde qui ne s’arrête jamais.</p></div><Arrow diagonal /></div>
          <div><span>02</span><div><h3>Conçu autour des personnes.</h3><p>La technologie n’est extraordinaire que lorsqu’elle améliore la vie.</p></div><Arrow diagonal /></div>
          <div><span>03</span><div><h3>Prêt pour demain.</h3><p>Un réseau tourné vers les possibilités de demain.</p></div><Arrow diagonal /></div>
        </div>
      </section>

      <section className="city-story">
        <img
          src="/images/connected-city.png"
          alt="Une ville côtière à la tombée de la nuit, ses rues illuminées reliant les quartiers"
          loading="lazy"
        />
        <div className="city-overlay" />
        <div className="city-content site-container">
          <span className="section-kicker">04 / PLUS QU’UNE INFRASTRUCTURE</span>
          <h2>Un million de petits moments.<br /><span>Une connexion puissante.</span></h2>
          <p>L’appel qui vous rapproche de ceux que vous aimez. L’idée qui devient une entreprise.<br />Les instants du quotidien qui deviennent essentiels.</p>
          <a className="light-link" href="#find-your-fit">Faire place aux possibilités <Arrow diagonal /></a>
        </div>
        <span className="city-coordinate">LES GENS. LES LIEUX. LES POSSIBILITÉS. / CONNECTÉS.</span>
      </section>

      <section
        id="business"
        ref={businessSection}
        className={`business-section${businessLight ? " is-light" : ""}`}
        style={{ "--light-radius": `${businessReveal * 150}%` } as CSSProperties}
      >
        <div className="site-container">
          <div className="section-kicker">
            <span>05 / Icom Telecom POUR LES ENTREPRISES</span>
            <span>ALLER PLUS LOIN. ENSEMBLE.</span>
          </div>
          <div className="business-grid">
            <div className="business-art" aria-hidden="true">
              <div className="building b1" /><div className="building b2" /><div className="building b3" /><div className="building b4" />
              <div className="business-orbit" /><span className="business-art-label">L’AMBITION, INTERCONNECTÉE.</span><span className="business-art-cross">+</span>
            </div>
            <div className="business-copy">
              <h2>Votre ambition.<br /><span>Notre réseau.</span></h2>
              <p>Du premier bureau au prochain marché, reliez vos équipes aux outils, aux personnes et aux opportunités qui font avancer votre activité.</p>
              <div className="business-feature"><span>01</span><div><h3>Des lieux de travail connectés</h3><p>Rassemblez les personnes et les sites.</p></div><Arrow diagonal /></div>
              <div className="business-feature"><span>02</span><div><h3>La place de grandir</h3><p>Des solutions qui suivent vos ambitions.</p></div><Arrow diagonal /></div>
              <div className="business-feature"><span>03</span><div><h3>Une voie plus claire</h3><p>Trouvez la connectivité adaptée à vos équipes.</p></div><Arrow diagonal /></div>
              <button className="solid-link" onClick={() => choose("Business")}>Découvrir la connectivité entreprise <Arrow /></button>
            </div>
          </div>
        </div>
      </section>

      <section id="find-your-fit" className="finder-section site-container">
        <span className="section-kicker">06 / TROUVONS VOTRE CONNEXION</span>
        <h2>Où souhaitez-vous<br />aller <span>ensuite ?</span></h2>
        <p>Une meilleure connexion commence avec vous. Dites-nous ce que vous recherchez.</p>
        <div className="finder-options">
          {(Object.keys(services) as Service[]).map((kind) => (
            <button key={kind} aria-pressed={audience === kind} className={audience === kind ? "is-picked" : ""} onClick={() => setAudience(kind)}>
              <Icon kind={kind} />
              <span>{kind === "Mobile" ? "En déplacement" : kind === "Home" ? "Pour mon domicile" : "Pour mon entreprise"}</span>
              <span className="pick-radio" />
            </button>
          ))}
        </div>
        {audience ? (
          <div className="finder-result" aria-live="polite">
            <span className="section-kicker">
              VOTRE POINT DE DÉPART / Icom Telecom {audience.toUpperCase()}
            </span>
            <h3>
              {audience === "Mobile"
                ? "Plus de liberté. Où que vous soyez."
                : audience === "Home"
                  ? "Rendez-vous plus connecté."
                  : "Mettez votre ambition sur le réseau."}
            </h3>
            <p>{services[audience].detail}</p>
            <button
              className="text-link"
              onClick={() => {
                setSelected(audience);
                document
                  .getElementById("service-details")
                  ?.scrollIntoView({ behavior: "smooth", block: "center" });
              }}
            >
              Voir les fonctionnalités de {audience.toLowerCase()} <Arrow />
            </button>
          </div>
        ) : (
          <div className="finder-placeholder">
            <span>+</span> SÉLECTIONNEZ VOTRE MONDE POUR EXPLORER VOS OPTIONS
          </div>
        )}
        <small className="availability-note">
          Concepts de service montrés à titre d'illustration. Couverture, forfaits, vitesses et
          disponibilité à confirmer.
        </small>
      </section>

      <section id="support" className="support-section site-container">
        <div>
          <span className="section-kicker">07 / DES QUESTIONS PERTINENTES</span>
          <h2>
            Bonnes questions.
            <br />
            <span>Réponses claires.</span>
          </h2>
          <p>
            Parce qu'une meilleure connexion
            <br />
            commence par la compréhension.
          </p>
        </div>
        <div className="faq-list">
          {faqs.map(([question, answer], index) => (
            <details key={question}>
              <summary>
                <span>0{index + 1}</span>
                {question}
                <i>+</i>
              </summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <footer className="site-footer">
        <div className="site-container">
          <div className="footer-callout">
            <div>
              <span className="section-kicker">L'AVENIR EST UNE CONNEXION PARTAGÉE.</span>
              <h2>
                Allons plus loin.
                <span>.</span>
              </h2>
            </div>
            <a href="#find-your-fit" aria-label="Trouvez votre connexion">
              <Arrow diagonal />
            </a>
          </div>
          <div className="footer-bottom">
            <a className="site-brand" href="#connectivity">
              <span className="site-brand-mark">I</span>Icom Telecom<sup>®</sup>
            </a>
            <span>Plus qu'un réseau. Un monde de possibilités.</span>
            <button onClick={onReplay}>
              Rejouer l'expérience <Arrow />
            </button>
          </div>
          <div className="footer-legal">
            <span>© 2026 Icom Telecom. Un avenir connecté.</span>
            <span>Nous sommes meilleurs, connectés.</span>
            <a href="#connectivity">Retour en haut ↑</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
