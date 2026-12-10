'use client'

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Arrow } from "./ui";
import type { LeadMode } from "./LeadModal";

export default function Nav({ openLead }: { openLead: (mode: LeadMode) => void }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const contactAutoShown = useRef(false);
  const lastScrollY = useRef(0);
  const closeMenu = () => setMenuOpen(false);
  const openContact = () => {
    contactAutoShown.current = true;
    setContactOpen(true);
    closeMenu();
  };
  const openContactMode = (mode: "callback") => {
    setContactOpen(false);
    openLead(mode);
  };

  useEffect(() => {
    const showOnScroll = () => {
      const connectivityTop = document.getElementById("connectivity")?.offsetTop ?? Infinity;
      const scrollingDown = window.scrollY > lastScrollY.current;
      lastScrollY.current = window.scrollY;
      if (
        scrollingDown &&
        !contactAutoShown.current &&
        window.scrollY >= connectivityTop
      ) {
        contactAutoShown.current = true;
        setContactOpen(true);
      }
    };
    window.addEventListener("scroll", showOnScroll, { passive: true });
    return () => window.removeEventListener("scroll", showOnScroll);
  }, []);

  return (
    <nav className="site-nav" aria-label="Navigation du site">
      <div className="site-utility">
        <div><span>PARTICULIERS</span><a href="#services">PRO</a></div>
        <div>
          <button type="button" data-analytics="contact_open" onClick={openContact}>Nous contacter</button>
          <a href="#support">Assistance</a>
        </div>
      </div>
      {contactOpen && (
        <div className="contact-menu" role="dialog" aria-label="Nous contacter">
          <button type="button" data-analytics="callback_open" onClick={() => openContactMode("callback")}>
            <span className="contact-menu-icon">↗</span>
            <span>Me faire rappeler</span>
          </button>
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
        <a href="#connectivity" className="site-brand"><Image className="site-brand-mark" src="/images/icom-logo.jpg" alt="" width={34} height={34} priority />Icom Telecom<sup>®</sup></a>
        <button className="nav-menu-button" type="button" aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"} aria-expanded={menuOpen} aria-controls="site-nav-menu" onClick={() => setMenuOpen((open) => !open)}>
          <span /><span /><span />
        </button>
        <div id="site-nav-menu" className={`site-nav-menu${menuOpen ? " is-open" : ""}`}>
          <div className="site-links">
            <a href="#services" onClick={closeMenu}>Solutions entreprises</a>
            <a href="#network" onClick={closeMenu}>Notre réseau</a>
            <a href="#business" onClick={closeMenu}>Pourquoi Icom</a>
            <a href="#support" onClick={closeMenu}>Assistance</a>
          </div>
          <div className="site-nav-actions">
            <button type="button" className="nav-partner" onClick={() => { closeMenu(); openLead("partner"); }}>Devenir partenaire</button>
            <button type="button" className="nav-quote" data-analytics="contact_open" onClick={openContact}>Nous contacter <Arrow diagonal /></button>
          </div>
        </div>
      </div>
    </nav>
  );
}
