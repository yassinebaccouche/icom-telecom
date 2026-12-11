import Image from "next/image";
import { Arrow } from "./ui";

export default function Footer({ onReplay }: { onReplay?: () => void }) {
  return (
    <footer className="site-footer" data-analytics-section="footer">
      <div className="site-container">
        <div className="footer-main">
          <div className="footer-callout">
            <span className="section-kicker">UNE CONNEXION, PLUSIEURS POSSIBILITÉS.</span>
            <h2>Votre prochain<br /><span>chapitre commence ici.</span></h2>
            <p>Parlez-nous de votre projet et trouvez la solution adaptée à votre activité.</p>
            <div className="footer-actions">
              <a className="footer-primary-cta" href="/contact">Demander un devis <Arrow diagonal /></a>
              <a href="/contact">Devenir partenaire <Arrow /></a>
              <a href="tel:+33123456789">Nous appeler <Arrow /></a>
            </div>
          </div>
          <div className="footer-links">
            <div>
              <span>EXPLORER</span>
              <a href="#services">La connectivité</a>
              <a href="#network">Notre réseau</a>
              <a href="#business">Pour les entreprises</a>
            </div>
            <div>
              <span>BESOIN D’AIDE ?</span>
              <a href="#support">Questions fréquentes</a>
              <a href="/contact">Trouver votre offre</a>
              <a href="/analytics">Voir les analytics</a>
              <button data-analytics="footer_replay" onClick={onReplay}>Rejouer l’expérience</button>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <a className="site-brand" href="#connectivity"><Image className="site-brand-mark" src="/images/icom-logo.jpg" alt="" width={34} height={34} />Icom Telecom<sup>®</sup></a>
          <p>Plus qu’un réseau.<br />Un monde de possibilités.</p>
          <a href="#connectivity">Retour en haut ↑</a>
        </div>
        <div className="footer-legal">
          <span>© 2026 Icom Telecom. Tous droits réservés.</span>
          <span>Nous sommes meilleurs, connectés.</span>
        </div>
      </div>
    </footer>
  );
}
