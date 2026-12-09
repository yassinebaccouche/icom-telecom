import { Arrow } from "./ui";

export default function Nav() {
  return (
    <nav className="site-nav" aria-label="Navigation du site">
      <a href="#connectivity" className="site-brand"><span className="site-brand-mark">I</span>Icom Telecom<sup>®</sup></a>
      <div className="site-links"><a href="#services">La connectivité</a><a href="#network">Notre réseau</a><a href="#business">Pour les entreprises</a><a href="#support">Assistance</a></div>
      <a className="site-nav-cta" href="#find-your-fit">Trouver votre connexion <Arrow diagonal /></a>
    </nav>
  );
}
