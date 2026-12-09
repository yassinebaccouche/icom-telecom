import { Arrow } from "./ui";

export default function Intro() {
  return (
    <section className="site-intro site-container">
      <div className="section-kicker" data-reveal><span>01 / UN MONDE PLUS CONNECTÉ</span><span>VOICI Icom Telecom</span></div>
      <div className="intro-grid">
        <h2>Un monde immense.<br /><span>Plus proche que jamais.</span></h2>
        <div><p>Certaines connexions changent une journée.<br />La bonne peut tout changer.</p><p className="muted-copy">Nous rapprochons les personnes, les foyers et les entreprises de ce qui compte. Grâce à des réseaux performants, à une technologie attentive et à la conviction qu’une connexion doit ouvrir de nouveaux horizons.</p><a className="text-link" href="#services">Trouver votre univers <Arrow /></a></div>
      </div>
      <div className="principles-strip"><span><i /> HUMAIN AVANT TOUT</span><span><i /> CONÇU POUR LES POSSIBILITÉS</span><span><i /> CONNECTÉ PAR NATURE</span></div>
    </section>
  );
}
