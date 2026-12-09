import type { RefObject } from "react";
import type { CSSProperties } from "react";
import { Arrow } from "./ui";

interface Props { sectionRef: RefObject<HTMLElement | null>; light: boolean; reveal: number; choose: () => void }

export default function Business({ sectionRef, light, reveal, choose }: Props) {
  return (
    <section id="business" ref={sectionRef} className={`business-section${light ? " is-light" : ""}`} style={{ "--light-radius": `${reveal * 150}%` } as CSSProperties}>
      <div className="site-container"><div className="section-kicker" data-reveal="left"><span>05 / Icom Telecom POUR LES ENTREPRISES</span><span>ALLER PLUS LOIN. ENSEMBLE.</span></div><div className="business-grid"><div className="business-art" data-reveal="left" aria-hidden="true"><div className="building b1" /><div className="building b2" /><div className="building b3" /><div className="building b4" /><div className="business-orbit" /><span className="business-art-label">L’AMBITION, INTERCONNECTÉE.</span><span className="business-art-cross">+</span></div>
      <div className="business-copy" data-reveal="right"><h2>Votre ambition.<br /><span>Notre réseau.</span></h2><p>Du premier bureau au prochain marché, reliez vos équipes aux outils, aux personnes et aux opportunités qui font avancer votre activité. Nous fournissons aussi une équipe commerciale dédiée à la prospection.</p><div className="business-feature"><span>01</span><div><h3>Des lieux de travail connectés</h3><p>Rassemblez les personnes et les sites.</p></div><Arrow diagonal /></div><div className="business-feature"><span>02</span><div><h3>La place de grandir</h3><p>Des solutions qui suivent vos ambitions.</p></div><Arrow diagonal /></div><div className="business-feature"><span>03</span><div><h3>Prospection & équipe commerciale</h3><p>Cold calls, prise de rendez-vous et développement commercial avec une sales team dédiée.</p></div><Arrow diagonal /></div><button className="solid-link" onClick={choose}>Découvrir la connectivité entreprise <Arrow /></button></div></div></div>
    </section>
  );
}
