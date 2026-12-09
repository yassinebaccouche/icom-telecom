import { Arrow } from "./ui";
import type { LeadMode } from "./LeadModal";

export default function Nav({ openLead }: { openLead: (mode: LeadMode) => void }) {
  return (
    <nav className="site-nav" aria-label="Navigation du site">
      <a href="#connectivity" className="site-brand"><span className="site-brand-mark">I</span>Icom Telecom<sup>®</sup></a>
      <div className="site-links"><a href="#services">La connectivité</a><a href="#network">Notre réseau</a><a href="#business">Pour les entreprises</a><a href="#support">Assistance</a></div>
      <div className="site-nav-actions">
        <button type="button" className="nav-partner" onClick={() => openLead("partner")}>Devenir partenaire</button>
        <button type="button" className="nav-quote" onClick={() => openLead("quote")}>Demander un devis <Arrow diagonal /></button>
      </div>
    </nav>
  );
}
