import Image from "next/image";
import { Arrow } from "./ui";

export default function Network() {
  return (
    <>
      <section id="network" className="network-section" data-analytics-section="network">
        <div className="site-container">
          <div className="network-heading" data-reveal>
            <span className="section-kicker">03 / NOS SOLUTIONS TÉLÉCOMS</span>
            <h2>Mobilité, fibre.<br /><span>Des solutions pour avancer.</span></h2>
          </div>
          <div className="reason-grid" data-reveal>
            <article><span>01</span><h3>Téléphonie mobile 5G</h3><p>Des forfaits, des smartphones et une gestion centralisée pour vos équipes.</p><strong>Mobile / Slicing 5G+</strong></article>
            <article><span>02</span><h3>Fibre très haut débit</h3><p>Une connexion fiable pour vos bureaux, vos sites et vos usages professionnels.</p><strong>Fibre / FTTH / FTTO</strong></article>
            <article><span>03</span><h3>Réseaux d’entreprise</h3><p>Interconnectez vos sites avec des solutions sécurisées et évolutives.</p><strong>IP VPN / SD-WAN</strong></article>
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
