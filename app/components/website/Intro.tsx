import Image from "next/image";
import { Arrow } from "./ui";

export default function Intro() {
  return (
    <section className="site-intro site-container" data-analytics-section="intro">
      <div className="section-kicker" data-reveal><span>01 / SOLUTIONS ENTREPRISE</span><span>ICOM TELECOM / PRO</span></div>
      <h2 className="business-hero-title" data-reveal>Les solutions télécoms<br /><span>et services entreprise.</span></h2>
      <div className="business-hero" data-reveal>
        <div className="business-hero-media">
          <Image src="/images/connected-city.png" alt="Ville connectée par une infrastructure télécom moderne" fill sizes="(max-width: 700px) calc(100vw - 40px), 58vw" priority />
          <div className="business-hero-shade" />
          <span>CONNECTIVITÉ / MOBILITÉ / SÉCURITÉ</span>
        </div>
        <div className="business-hero-promo">
          <span className="business-promo-label">OFFRE PRO</span>
          <small>Une connectivité pensée pour votre activité</small>
          <h3>Fibre & 5G<br />pour avancer.</h3>
          <p>Une solution claire pour connecter vos équipes, vos sites et vos usages professionnels.</p>
          <a href="#services">Découvrir les solutions <Arrow diagonal /></a>
        </div>
      </div>
      <div className="hero-trust">
        <div><strong>5G+</strong><span>Mobilité performante</span></div>
        <div><strong>Fibre</strong><span>Très haut débit</span></div>
        <div><strong>24/7</strong><span>Accompagnement</span></div>
        <div><strong>Sécurité</strong><span>Solutions cloud</span></div>
      </div>
    </section>
  );
}
