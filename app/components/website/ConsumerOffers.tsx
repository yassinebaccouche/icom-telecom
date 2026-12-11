import Image from "next/image";
import Link from "next/link";
import { Arrow } from "./ui";

const offers = [
  {
    title: "iPhone 18 Pro",
    tag: "Smartphone",
    description: "Profitez d’une remise sur l’achat avec engagement.",
    price: "200 €",
    priceLabel: "de remise",
    image: "/images/offers/iphone-18-pro.jpg",
    href: "/offers/iphone-18-pro",
  },
  {
    title: "SFR Fibre Power avec Box 10",
    tag: "Fibre",
    description: "WiFi 7 + TV + débit jusqu’à 2 Gb/s.",
    price: "36,99 €",
    priceLabel: "/mois",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=88",
    href: "/contact",
  },
  {
    title: "Forfait 60 Go 5G",
    tag: "Mobile",
    description: "Un forfait avec 60 Go pour rester connecté partout.",
    price: "10,99 €",
    priceLabel: "/mois",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=88",
    href: "/contact",
  },
  {
    title: "Xiaomi REDMI 17 Pro",
    tag: "Smartphone",
    description: "Découvrez ce smartphone avec votre forfait mobile.",
    price: "À partir de 1 €",
    priceLabel: "avec forfait",
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=900&q=88",
    href: "/offers/redmi-17-pro",
  },
];

export default function ConsumerOffers() {
  return (
    <section id="offers" className="consumer-offers" data-analytics-section="offers">
      <div className="consumer-offers-inner site-container">
        <div className="consumer-offers-heading" data-reveal>
          <span className="section-kicker">04 / OFFRES PARTICULIERS</span>
          <h2>Des offres simples.<br /><span>Pour votre quotidien.</span></h2>
          <p>Smartphones, forfaits mobiles et fibre pour rester connecté partout.</p>
        </div>
        <div className="consumer-offers-grid" data-reveal>
          {offers.map((offer) => (
            <article className="consumer-offer-card" key={offer.title}>
              <div className="consumer-offer-media">
                <Image src={offer.image} alt={offer.title} fill sizes="(max-width: 700px) calc(100vw - 40px), 50vw" />
                <span>{offer.tag}</span>
              </div>
              <div className="consumer-offer-copy">
                <h3>{offer.title}</h3>
                <p>{offer.description}</p>
                <strong>{offer.price}</strong>
                <small>{offer.priceLabel}</small>
                <Link href={offer.href} data-analytics="consumer_offer" data-analytics-label={offer.title}>
                  Découvrir l’offre <Arrow />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
