import { Arrow } from "./ui";

export default function Footer({ onReplay }: { onReplay: () => void }) {
  return (
    <footer className="site-footer"><div className="site-container"><div className="footer-callout"><div><span className="section-kicker">L&apos;AVENIR EST UNE CONNEXION PARTAGÉE.</span><h2>Allons plus loin.<span>.</span></h2></div><a href="#find-your-fit" aria-label="Trouvez votre connexion"><Arrow diagonal /></a></div><div className="footer-bottom"><a className="site-brand" href="#connectivity"><span className="site-brand-mark">I</span>Icom Telecom<sup>®</sup></a><span>Plus qu&apos;un réseau. Un monde de possibilités.</span><button onClick={onReplay}>Rejouer l&apos;expérience <Arrow /></button></div><div className="footer-legal"><span>© 2026 Icom Telecom. Un avenir connecté.</span><span>Nous sommes meilleurs, connectés.</span><a href="#connectivity">Retour en haut ↑</a></div></div></footer>
  );
}
