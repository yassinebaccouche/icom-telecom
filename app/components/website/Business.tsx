import type { RefObject } from "react";
import type { CSSProperties } from "react";
import { Arrow } from "./ui";

interface Props { sectionRef: RefObject<HTMLElement | null>; light: boolean; reveal: number; choose: () => void }

export default function Business({ sectionRef, light, reveal, choose }: Props) {
  return (
    <section id="business" ref={sectionRef} className={`business-section${light ? " is-light" : ""}`} data-analytics-section="business" style={{ "--light-radius": `${reveal * 150}%` } as CSSProperties}>
      <div className="site-container">
        <div className="business-help" data-reveal>
          <div>
            <span className="section-kicker">05 / BESOIN D’AIDE POUR CHOISIR ?</span>
            <h2>Votre conseiller vous aide<br />à trouver la bonne offre.</h2>
            <p>Expliquez-nous votre activité, vos équipes et vos usages. Nous vous orientons vers la solution la plus adaptée, avec une option de marque blanche pour les partenaires.</p>
          </div>
          <div className="business-help-actions">
            <button type="button" onClick={choose}>Trouver ma solution <Arrow diagonal /></button>
            <a href="tel:+33123456789"><span>APPEL GRATUIT</span><strong>+33 1 23 45 67 89</strong><small>Du lundi au vendredi</small></a>
          </div>
        </div>
      </div>
    </section>
  );
}
