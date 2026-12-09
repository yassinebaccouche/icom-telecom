'use client'

import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { Service } from "./data";
import Nav from "./Nav";
import Intro from "./Intro";
import Services from "./Services";
import Network from "./Network";
import Business from "./Business";
import FinderSupport from "./FinderSupport";
import Footer from "./Footer";
import ChatWidget from "./ChatWidget";
import LeadModal, { type LeadMode } from "./LeadModal";
import "./styles/navigation.css";
import "./styles/content.css";
import "./styles/sections.css";

export default function WebsitePage({ onReplay }: { onReplay: () => void }) {
  const [selected, setSelected] = useState<Service>("Mobile");
  const [audience, setAudience] = useState<Service | null>(null);
  const businessSection = useRef<HTMLElement>(null);
  const [businessLight, setBusinessLight] = useState(false);
  const [businessReveal, setBusinessReveal] = useState(0);
  const [leadMode, setLeadMode] = useState<LeadMode | null>(null);

  useEffect(() => {
    const section = businessSection.current;
    if (!section) return;
    let frame = 0;
    const updateReveal = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = section.getBoundingClientRect();
        const start = window.innerHeight * 1.02;
        const end = window.innerHeight * 0.28;
        const raw = Math.max(0, Math.min(1, (start - rect.top) / (start - end)));
        const progress = raw * raw * (3 - 2 * raw);
        setBusinessReveal(progress);
        setBusinessLight(progress > 0.06);
      });
    };
    updateReveal();
    window.addEventListener("scroll", updateReveal, { passive: true });
    window.addEventListener("resize", updateReveal);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("scroll", updateReveal); window.removeEventListener("resize", updateReveal); };
  }, []);

  useEffect(() => {
    const elements = document.querySelectorAll("[data-reveal]");
    if (!("IntersectionObserver" in window)) { elements.forEach((element) => element.classList.add("is-revealed")); return; }
    const observer = new IntersectionObserver((entries) => { entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add("is-revealed"); observer.unobserve(entry.target); } }); }, { threshold: 0.14, rootMargin: "0px 0px -8%" });
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  const choose = (service: Service) => {
    setAudience(service);
    document.getElementById("find-your-fit")?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  };

  return (
    <div className={`telecom-site${businessLight ? " is-light" : ""}`} id="connectivity" style={{ "--light-radius": `${businessReveal * 150}%` } as CSSProperties}>
      <Nav openLead={setLeadMode} /><Intro /><Services selected={selected} setSelected={setSelected} openLead={setLeadMode} /><Network /><Business sectionRef={businessSection} light={businessLight} reveal={businessReveal} choose={() => choose("Business")} /><FinderSupport /><Footer onReplay={onReplay} />
      <ChatWidget />
      <LeadModal mode={leadMode} onClose={() => setLeadMode(null)} />
    </div>
  );
}
