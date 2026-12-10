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
            <span className="section-kicker">05 / MARQUE BLANCHE</span>
            <h2>Votre marque.<br /><span>Notre savoir-faire.</span></h2>
            <p>Distribuez nos services télécoms sous votre propre identité grâce à notre offre de marque blanche, avec l’infrastructure et le support Icom Telecom.</p>
          </div>
          <div className="business-help-actions">
            <button type="button" className="white-label-cta" onClick={choose}>Découvrir la marque blanche <Arrow diagonal /></button>
            <a href="tel:+33123456789"><span>APPEL GRATUIT</span><strong>+33 1 23 45 67 89</strong><small>Du lundi au vendredi</small></a>
          </div>
        </div>
      </div>
    </section>
  );
}
