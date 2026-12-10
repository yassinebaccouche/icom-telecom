import { faqs } from "./data";

export default function FinderSupport() {
  return (
    <section id="support" className="support-section site-container" data-analytics-section="support">
        <div data-reveal="left">
          <span className="section-kicker">06 / DES QUESTIONS PERTINENTES</span>
          <h2>Bonnes questions.<br /><span>Réponses claires.</span></h2>
          <p>Parce qu&apos;une meilleure connexion<br />commence par la compréhension.</p>
        </div>
        <div className="faq-list" data-reveal="right">
          {faqs.map(([question, answer], index) => (
            <details key={question}>
              <summary data-analytics="faq_open" data-analytics-label={question}><span>0{index + 1}</span>{question}<i>+</i></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
    </section>
  );
}
