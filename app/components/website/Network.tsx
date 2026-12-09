import Globe from "./Globe";
import { Arrow } from "./ui";

export default function Network() {
  return (
    <>
      <section id="network" className="network-section">
        <div className="site-container network-layout">
          <div className="network-copy" data-reveal="left"><span className="section-kicker">03 / LE RÉSEAU QUI SE CACHE DERRIÈRE</span><h2>Invisible.<br />Jusqu’à rendre<br /><span>tout possible.</span></h2><p>Derrière chaque « allô », chaque progrès, chaque moment partagé : un monde de connexions qui fonctionne comme un tout.</p><p className="muted-copy">Notre vision rassemble la fibre, le mobile et une infrastructure intelligente. Pour vous laisser vous concentrer sur l’essentiel : ce que vous voulez faire.</p><a className="text-link" href="#find-your-fit">Explorer les possibilités <Arrow /></a></div>
          <div className="globe-container" data-reveal="right"><Globe /><div className="network-caption"><span>UN ÉCOSYSTÈME CONNECTÉ</span><span>VISUALISATION RÉSEAU / ILLUSTRATIVE</span></div></div>
        </div>
        <div className="network-pillars site-container" data-reveal><div><span>01</span><div><h3>Conçu pour performer.</h3><p>Une infrastructure puissante pour un monde qui ne s’arrête jamais.</p></div><Arrow diagonal /></div><div><span>02</span><div><h3>Conçu autour des personnes.</h3><p>La technologie n’est extraordinaire que lorsqu’elle améliore la vie.</p></div><Arrow diagonal /></div><div><span>03</span><div><h3>Prêt pour demain.</h3><p>Un réseau tourné vers les possibilités de demain.</p></div><Arrow diagonal /></div></div>
      </section>
      <section className="city-story"><img src="/images/connected-city.png" alt="Une ville côtière à la tombée de la nuit, ses rues illuminées reliant les quartiers" loading="lazy" /><div className="city-overlay" /><div className="city-content site-container" data-reveal="left"><span className="section-kicker">04 / PLUS QU’UNE INFRASTRUCTURE</span><h2>Un million de petits moments.<br /><span>Une connexion puissante.</span></h2><p>L’appel qui vous rapproche de ceux que vous aimez. L’idée qui devient une entreprise.<br />Les instants du quotidien qui deviennent essentiels.</p><a className="light-link" href="#find-your-fit">Faire place aux possibilités <Arrow diagonal /></a></div><span className="city-coordinate">LES GENS. LES LIEUX. LES POSSIBILITÉS. / CONNECTÉS.</span></section>
    </>
  );
}
