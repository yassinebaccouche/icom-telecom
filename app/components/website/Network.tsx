import Image from "next/image";
import { Arrow } from "./ui";

export default function Network() {
  return (
    <>
      <section id="network" className="network-section" data-analytics-section="network">
        <div className="site-container">
          <div className="network-heading" data-reveal>
            <span className="section-kicker">03 / POURQUOI CHOISIR ICOM TELECOM</span>
            <h2>Un partenaire télécom.<br /><span>Un guichet unique.</span></h2>
          </div>
          <div className="reason-grid" data-reveal>
            <article><span>01</span><h3>Performance des réseaux</h3><p>Fibre, mobile 5G et infrastructure pensée pour les usages professionnels.</p><strong>5G+ / Très haut débit</strong></article>
            <article><span>02</span><h3>Guichet unique</h3><p>Opérateur et intégrateur, nous réunissons les solutions dans un seul parcours.</p><strong>Mobile / Fibre / IT</strong></article>
            <article><span>03</span><h3>Accompagnement qualité</h3><p>Une équipe qui comprend vos besoins et vous aide à choisir la bonne solution.</p><strong>Conseil / Déploiement</strong></article>
            <article><span>04</span><h3>Engagement responsable</h3><p>Des choix de technologie et de service pensés pour durer.</p><strong>Performance / Durabilité</strong></article>
          </div>
          <div className="network-showcase" data-reveal>
            <Image src="/images/connected-city.png" alt="Infrastructure de connectivité urbain" fill sizes="(max-width: 700px) calc(100vw - 40px), 100vw" />
            <div className="network-showcase-shade" />
            <div><span>RÉSEAUX / MOBILITÉ / CLOUD</span><h3>Une infrastructure pour faire avancer votre entreprise.</h3><a href="/contact">Explorer les possibilités <Arrow /></a></div>
          </div>
        </div>
      </section>
    </>
  );
}
