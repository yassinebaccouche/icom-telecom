import Image from "next/image";
import Link from "next/link";

export type CategoryCard = {
  title: string;
  description: string;
  price: string;
  label: string;
  image: string;
  href?: string;
};

export default function CategoryPage({
  breadcrumb,
  title,
  intro,
  cards,
}: {
  breadcrumb: string;
  title: string;
  intro: string;
  cards: CategoryCard[];
}) {
  return (
    <main className="category-page">
      <header className="catalog-header">
        <Link className="contact-brand" href="/">
          <Image src="/images/icom-logo.jpg" alt="" width={34} height={34} priority />
          Icom Telecom<sup>®</sup>
        </Link>
        <nav aria-label={`Navigation ${title}`}>
          <Link href="/#offers">Offres particuliers</Link>
          <Link href="/#services">Entreprises</Link>
          <Link href="/#support">Aide</Link>
        </nav>
        <Link className="contact-back" href="/">Retour au site ↑</Link>
      </header>

      <div className="catalog-breadcrumb">
        <Link href="/">Accueil</Link><span>/</span>
        <strong>{breadcrumb}</strong>
      </div>

      <section className="category-heading">
        <span>OFFRES PARTICULIERS</span>
        <h1>{title}</h1>
        <p>{intro}</p>
      </section>

      <section className="category-grid">
        {cards.map((card) => (
          <article className="category-card" key={card.title}>
            <div className="category-card-image">
              <Image src={card.image} alt={card.title} fill sizes="(max-width: 700px) 100vw, 33vw" />
              <span>{card.label}</span>
            </div>
            <div className="category-card-copy">
              <h2>{card.title}</h2>
              <p>{card.description}</p>
              <strong>{card.price}</strong>
              <Link href={card.href ?? "/callback"}>Découvrir l’offre</Link>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
