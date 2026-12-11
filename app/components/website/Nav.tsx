'use client'

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Arrow } from "./ui";

const consumerMenus = {
  "Box Internet": [
    { title: "Offres", links: [["Box Internet", "/sections/box-internet"], ["Options Box", "/sections/options-box"]] },
    { title: "Équipements", links: [["Box et décodeurs", "/sections/box-decodeurs"], ["Répéteurs WiFi", "/sections/repetiteurs-wifi"], ["Accessoires Box", "/sections/accessoires-box"]] },
    { title: "Avantages Icom", links: [["Couverture Internet", "/sections/couverture-internet"], ["Connexion continue", "/sections/connexion-continue"]] },
    { title: "Déjà client", links: [["Changer d’offre", "/sections/changer-d-offre"], ["Déménagement Internet", "/sections/demenagement-internet"], ["Gérer vos options", "/sections/gerer-vos-options"]] },
  ],
  "Forfaits mobile": [
    { title: "Offres", links: [["Forfait mobile 5G/5G+", "/sections/forfait-mobile-5g"], ["La 5G / 5G+ chez Icom", "/sections/5g-chez-icom"], ["Options mobile", "/sections/options-mobile"]] },
    { title: "Avantages Icom", links: [["Couverture réseau", "/sections/couverture-reseau"], ["Les Plus Smartphone", "/sections/plus-smartphone"], ["Offres de remboursement", "/sections/remboursement"]] },
    { title: "Solutions pratiques", links: [["eSIM", "/sections/esim"], ["Carte prépayée", "/sections/carte-prepayee"]] },
    { title: "Déjà client", links: [["Changer d’offre", "/sections/changer-d-offre-mobile"], ["Gérer vos options mobiles", "/sections/gerer-options-mobile"], ["Recharger votre carte", "/sections/recharger-carte"]] },
  ],
  "Téléphones": [
    { title: "Téléphones", links: [["Tous les téléphones", "/sections/tous-les-telephones"], ["Apple", "/sections/apple"], ["Samsung", "/sections/samsung"], ["Xiaomi", "/sections/xiaomi"], ["Honor", "/sections/honor"]] },
    { title: "Bons plans", links: [["Téléphones reconditionnés", "/sections/telephones-reconditionnes"], ["Bons plans mobile", "/sections/bons-plans-mobile"], ["Téléphones à 1 €", "/sections/telephone-a-1-euro"], ["Pack ado protégé", "/sections/pack-ado-protege"]] },
    { title: "Accessoires", links: [["Montres connectées", "/sections/montres-connectees"], ["Lunettes connectées", "/sections/lunettes-connectees"], ["Coques et protections", "/sections/coques-protections"], ["Charge et stockage", "/sections/charge-stockage"]] },
    { title: "Déjà client", links: [["Changer de téléphone", "/sections/changer-de-telephone"], ["Gérer vos options mobile", "/sections/gerer-options-mobile"]] },
  ],
  "Box + Mobile": [
    { title: "Offres", links: [["Offres Box + Mobile", "/sections/box-mobile"], ["Client mobile + une Box", "/sections/client-mobile-une-box"], ["Client Box + un forfait mobile", "/sections/client-box-forfait-mobile"]] },
    { title: "Avantages Icom", links: [["Icom Multi", "/sections/icom-multi"], ["Changer d’opérateur", "/sections/changer-operateur"], ["Changer d’appareil", "/sections/changer-appareil"]] },
    { title: "Déjà client", links: [["Créer un groupe Box + Mobile", "/sections/groupe-box-mobile"], ["Partager vos gigas", "/sections/partager-vos-gigas"]] },
  ],
  "Maison Sécurisée": [
    { title: "Offres", links: [["Offre Maison Sécurisée", "/sections/maison-securisee"], ["Personnaliser votre offre", "/sections/personnaliser-maison-securisee"]] },
    { title: "Équipements", links: [["Maison connectée", "/sections/maison-connectee"], ["Caméra WiFi", "/sections/camera-wifi"], ["Détecteur de mouvement", "/sections/detecteur-mouvement"], ["Détecteur d’ouverture", "/sections/detecteur-ouverture"]] },
    { title: "Déjà client", links: [["Enrichir votre offre", "/sections/enrichir-votre-offre"]] },
  ],
};

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [consumerMenuOpen, setConsumerMenuOpen] = useState<string | null>(null);
  const closeMenu = () => {
    setMenuOpen(false);
    setConsumerMenuOpen(null);
  };
  const openContact = () => {
    setContactOpen(true);
    closeMenu();
  };

  return (
    <nav
      className="site-nav"
      aria-label="Navigation du site"
      onMouseLeave={() => setConsumerMenuOpen(null)}
    >
      {contactOpen && (
        <div className="contact-menu" role="dialog" aria-label="Nous contacter">
          <Link href="/callback" data-analytics="callback_open" onClick={() => setContactOpen(false)}>
            <span className="contact-menu-icon">↗</span>
            <span>Me faire rappeler</span>
          </Link>
          <Link className="contact-menu-write" href="/contact" data-analytics="write_open" onClick={() => setContactOpen(false)}>
            <span className="contact-menu-icon">✉</span>
            <span>Nous écrire</span>
          </Link>
          <a className="contact-menu-phone-link" href="tel:+33123456789">
            <span className="contact-menu-phone">+33 1 23 45 67 89</span>
            <small>Service & appel gratuits</small>
          </a>
          <button type="button" className="contact-menu-close" onClick={() => setContactOpen(false)} aria-label="Fermer le menu contact">×</button>
        </div>
      )}
      <div className="site-nav-main">
        <Link href="/" className="site-brand"><Image className="site-brand-mark" src="/images/icom-logo.jpg" alt="" width={34} height={34} priority />Icom Telecom<sup>®</sup></Link>
        <button className="nav-menu-button" type="button" aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"} aria-expanded={menuOpen} aria-controls="site-nav-menu" onClick={() => setMenuOpen((open) => !open)}>
          <span /><span /><span />
        </button>
        <div id="site-nav-menu" className={`site-nav-menu${menuOpen ? " is-open" : ""}`}>
          <div className="site-links">
            <Link href="/#services" onClick={closeMenu}>Solutions entreprises</Link>
            <Link href="/#network" onClick={closeMenu}>Notre réseau</Link>
            <Link href="/#business" onClick={closeMenu}>Pourquoi Icom</Link>
            <Link href="/#support" onClick={closeMenu}>Assistance</Link>
          </div>
          <div className="mobile-offers-list" aria-label="Nos offres">
            <span>Nos offres</span>
            {[
              ["Box Internet", "/sections/box-internet"],
              ["Forfaits mobile", "/sections/forfait-mobile-5g"],
              ["Téléphones", "/sections/tous-les-telephones"],
              ["Box + Mobile", "/sections/box-mobile"],
              ["Maison Sécurisée", "/sections/maison-securisee"],
            ].map(([label, href]) => (
              <Link key={label} href={href} onClick={closeMenu}>
                {label}<i>›</i>
              </Link>
            ))}
          </div>
          <div className="mobile-contact-strip">
            <Link href="/callback" onClick={closeMenu}>
              <span>↗</span>
              Me faire rappeler
            </Link>
            <Link href="/contact" onClick={closeMenu}>
              <span>✉</span>
              Nous écrire
            </Link>
            <a href="tel:+33123456789">
              <strong>+33 1 23 45 67 89</strong>
              <small>Appel gratuit</small>
            </a>
          </div>
          <div className="site-nav-actions">
            <Link className="nav-partner" href="/contact" onClick={closeMenu}>Devenir partenaire</Link>
            <button type="button" className="nav-quote" data-analytics="contact_open" onClick={openContact}>Nous contacter <Arrow diagonal /></button>
          </div>
        </div>
      </div>
      <div className="consumer-category-bar" aria-label="Offres particuliers">
        {[
          ["Box Internet", "/sections/box-internet"],
          ["Forfaits mobile", "/sections/forfait-mobile-5g"],
          ["Téléphones", "/sections/tous-les-telephones"],
          ["Box + Mobile", "/sections/box-mobile"],
          ["Maison Sécurisée", "/sections/maison-securisee"],
        ].map(([category, href]) => (
          <Link
            key={category}
            href={href}
            className={consumerMenuOpen === category ? "is-active" : ""}
            onMouseEnter={() => setConsumerMenuOpen(category)}
            onFocus={() => setConsumerMenuOpen(category)}
            onClick={() => setConsumerMenuOpen(null)}
          >
            {category}
          </Link>
        ))}
      </div>
      {consumerMenuOpen && (
        <div
          className="consumer-mega-menu"
          onMouseEnter={() => undefined}
        >
          {consumerMenus[consumerMenuOpen as keyof typeof consumerMenus].map((column) => (
            <div key={column.title}>
              <h3>{column.title}</h3>
              {column.links.map(([label, href]) => (
                <Link
                  key={label}
                  href={href}
                  onClick={() => setConsumerMenuOpen(null)}
                >
                  {label}
                </Link>
              ))}
            </div>
          ))}
        </div>
      )}
    </nav>
  );
}
