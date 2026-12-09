import type { Service } from "./data";
import { faqs, services } from "./data";
import { Arrow, Icon } from "./ui";

interface Props { audience: Service | null; setAudience: (service: Service) => void; setSelected: (service: Service) => void }

export default function FinderSupport({ audience, setAudience, setSelected }: Props) {
  return (
    <>
      <section id="find-your-fit" className="finder-section site-container"><span className="section-kicker" data-reveal="left">06 / TROUVONS VOTRE CONNEXION</span><h2 data-reveal>Où souhaitez-vous<br />aller <span>ensuite ?</span></h2><p data-reveal>Une meilleure connexion commence avec vous. Dites-nous ce que vous recherchez.</p>
        <div className="finder-options">{(Object.keys(services) as Service[]).map((kind) => <button key={kind} data-reveal aria-pressed={audience === kind} className={audience === kind ? "is-picked" : ""} onClick={() => setAudience(kind)}><Icon kind={kind} /><span>{kind === "Mobile" ? "En déplacement" : kind === "Home" ? "Pour mon domicile" : "Pour mon entreprise"}</span><span className="pick-radio" /></button>)}</div>
        {audience ? <div className="finder-result" data-reveal aria-live="polite"><span className="section-kicker">VOTRE POINT DE DÉPART / Icom Telecom {audience.toUpperCase()}</span><h3>{audience === "Mobile" ? "Plus de liberté. Où que vous soyez." : audience === "Home" ? "Rendez-vous plus connecté." : "Mettez votre ambition sur le réseau."}</h3><p>{services[audience].detail}</p><button className="text-link" onClick={() => { setSelected(audience); document.getElementById("service-details")?.scrollIntoView({ behavior: "smooth", block: "center" }); }}>Voir les fonctionnalités de {audience.toLowerCase()} <Arrow /></button></div> : <div className="finder-placeholder" data-reveal><span>+</span> SÉLECTIONNEZ VOTRE MONDE POUR EXPLORER VOS OPTIONS</div>}
        <small className="availability-note">Concepts de service montrés à titre d&apos;illustration. Couverture, forfaits, vitesses et disponibilité à confirmer.</small>
      </section>
      <section id="support" className="support-section site-container"><div data-reveal="left"><span className="section-kicker">07 / DES QUESTIONS PERTINENTES</span><h2>Bonnes questions.<br /><span>Réponses claires.</span></h2><p>Parce qu&apos;une meilleure connexion<br />commence par la compréhension.</p></div><div className="faq-list" data-reveal="right">{faqs.map(([question, answer], index) => <details key={question}><summary><span>0{index + 1}</span>{question}<i>+</i></summary><p>{answer}</p></details>)}</div></section>
    </>
  );
}
