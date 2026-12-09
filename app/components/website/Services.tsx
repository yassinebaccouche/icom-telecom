import type { PointerEvent } from "react";
import type { Service } from "./data";
import { services } from "./data";
import { Arrow, Icon } from "./ui";

interface Props { selected: Service; setSelected: (service: Service) => void; choose: (service: Service) => void }

export default function Services({ selected, setSelected, choose }: Props) {
  const handlePointerMove = (event: PointerEvent<HTMLButtonElement>) => {
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mouse-x", `${event.clientX - rect.left}px`);
    card.style.setProperty("--mouse-y", `${event.clientY - rect.top}px`);
    const rotateY = ((event.clientX - rect.left) / rect.width - 0.5) * 5;
    const rotateX = ((event.clientY - rect.top) / rect.height - 0.5) * -5;
    card.style.setProperty("--rotate-x", `${rotateX}deg`);
    card.style.setProperty("--rotate-y", `${rotateY}deg`);
  };

  const resetPointer = (event: PointerEvent<HTMLButtonElement>) => {
    event.currentTarget.style.setProperty("--rotate-x", "0deg");
    event.currentTarget.style.setProperty("--rotate-y", "0deg");
  };

  return (
    <section id="services" className="services-section site-container">
      <div className="section-kicker" data-reveal="left"><span>02 / VOTRE CONNEXION</span><span>UN RÉSEAU. PLUSIEURS POSSIBILITÉS.</span></div>
      <div className="section-title-row" data-reveal="right"><h2>Pensé pour votre<br /><span>façon d’être connecté.</span></h2><p>Chez vous. En déplacement. En avance sur demain.<br />Il existe une connexion Icom Telecom faite pour vous.</p></div>
      <div className="service-cards">
        {(Object.keys(services) as Service[]).map((kind, index) => (
          <button key={kind} data-reveal className={`service-card service-${kind.toLowerCase()}`} onClick={() => { setSelected(kind); document.getElementById("service-details")?.scrollIntoView({ behavior: "smooth", block: "center" }); }} onPointerMove={handlePointerMove} onPointerLeave={resetPointer}>
            <div className="service-card-top"><span>0{index + 1} / {kind === "Mobile" ? "MOBILE" : kind === "Home" ? "DOMICILE" : "ENTREPRISE"}</span><Arrow diagonal /></div>
            <div className="service-art"><Icon kind={kind} /><div className="art-ring ring-1" /><div className="art-ring ring-2" /><div className="art-ring ring-3" /></div>
            <h3>{kind === "Mobile" ? "La liberté, partout." : kind === "Home" ? "Plus proche de chez vous." : "Votre prochain grand projet."}</h3>
            <p>{kind === "Mobile" ? "Emportez votre monde avec vous." : kind === "Home" ? "Plus de vie. Moins d’attente." : "Les grandes entreprises commencent connectées."}</p>
            <span className="service-explore">Découvrir {kind === "Mobile" ? "le mobile" : kind === "Home" ? "la fibre" : "l’offre entreprise"} <Arrow /></span>
          </button>
        ))}
      </div>
      <div className="services-marquee" aria-label="Nos univers connectés">
        <div className="services-marquee-track">
          <span>MOBILE <i>•</i> FIBRE <i>•</i> ENTREPRISE <i>•</i> POSSIBILITÉS <i>•</i></span>
          <span aria-hidden="true">MOBILE <i>•</i> FIBRE <i>•</i> ENTREPRISE <i>•</i> POSSIBILITÉS <i>•</i></span>
        </div>
      </div>
      <div className="service-detail" id="service-details" data-reveal>
        <div className="service-tabs" role="tablist" aria-label="Offres de connectivité">{(Object.keys(services) as Service[]).map((kind) => <button key={kind} id={`tab-${kind}`} role="tab" aria-selected={selected === kind} aria-controls="service-panel" onClick={() => setSelected(kind)}>{kind === "Mobile" ? "Mobile 5G" : kind === "Home" ? "Fibre domestique" : "Entreprises"}<span>↗</span></button>)}</div>
        <div className="service-panel" id="service-panel" role="tabpanel" aria-labelledby={`tab-${selected}`} key={selected}><div><span className="section-kicker">{services[selected].tag}</span><h3>{services[selected].title}</h3></div><div><p>{services[selected].text}</p><ul>{services[selected].features.map((feature) => <li key={feature}><span>↗</span>{feature}</li>)}</ul><button className="solid-link" onClick={() => choose(selected)}>Trouver ma connexion {selected === "Mobile" ? "mobile" : selected === "Home" ? "domicile" : "professionnelle"} <Arrow /></button></div></div>
      </div>
    </section>
  );
}
