'use client'

import { useState, type CSSProperties } from "react"
import Image from "next/image"
import Link from "next/link"
import "../../contact.css"

const products: Record<string, {
  name: string
  brand: string
  image: string
  colors: { name: string; value: string }[]
  storage: string[]
  price: string
  priceLabel: string
  bonus: string
}> = {
  "iphone-18-pro": {
    name: "iPhone 18 Pro",
    brand: "Apple",
    image: "/images/offers/iphone-18-pro.jpg",
    colors: [
      { name: "Bordeaux", value: "#8b1f32" },
      { name: "Glacier", value: "#c6d6df" },
      { name: "Silver", value: "#d5d5d2" },
      { name: "Black", value: "#17191d" },
    ],
    storage: ["256 Go", "512 Go", "1 To"],
    price: "200 €",
    priceLabel: "de remise",
    bonus: "100 € bonus repris",
  },
  "redmi-17-pro": {
    name: "Xiaomi REDMI 17 Pro",
    brand: "Xiaomi",
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=900&q=88",
    colors: [
      { name: "Bleu", value: "#4f6b86" },
      { name: "Noir", value: "#202226" },
      { name: "Blanc", value: "#e8e8e5" },
    ],
    storage: ["128 Go", "256 Go", "512 Go"],
    price: "À partir de 1 €",
    priceLabel: "avec forfait",
    bonus: "Livraison offerte",
  },
}

export default function OfferConfigurator({ slug }: { slug: string }) {
  const product = products[slug] ?? products["iphone-18-pro"]
  const [color, setColor] = useState(product.colors[0])
  const [storage, setStorage] = useState(product.storage[0])

  return (
    <main className="offer-page">
      <header className="contact-header">
        <Link className="contact-brand" href="/">
          <Image src="/images/icom-logo.jpg" alt="" width={34} height={34} priority />
          Icom Telecom<sup>®</sup>
        </Link>
        <nav aria-label="Navigation offre">
          <Link href="/#offers">Offres</Link>
          <Link href="/#services">Téléphones</Link>
          <Link href="/#network">Notre réseau</Link>
          <Link href="/#support">Aide</Link>
        </nav>
        <Link className="contact-back" href="/#offers">Retour aux offres ↑</Link>
      </header>

      <div className="offer-breadcrumb">
        <Link href="/">Accueil</Link><span>/</span>
        <Link href="/#offers">Téléphones</Link><span>/</span>
        <strong>{product.name}</strong>
      </div>

      <section className="offer-heading">
        <div>
          <span className="offer-badge">Offre spéciale</span>
          <span className="offer-bonus">{product.bonus}</span>
        </div>
        <h1>{product.name}</h1>
        <p className="offer-rating"><strong>4,79/5</strong> <span>★</span> 73 avis</p>
        <Link href="/callback">{product.brand} ›</Link>
      </section>

      <section className="offer-layout">
        <div className="offer-gallery">
          <button type="button" aria-label="Produit précédent">‹</button>
          <div className="offer-product-image">
            <Image src={product.image} alt={product.name} fill sizes="(max-width: 900px) 90vw, 45vw" priority />
          </div>
          <button type="button" aria-label="Produit suivant">›</button>
          <div className="offer-thumbnails" aria-label="Couleurs disponibles">
            {product.colors.map((item) => (
              <button
                key={item.name}
                type="button"
                className={item.name === color.name ? "is-selected" : ""}
                onClick={() => setColor(item)}
                aria-label={item.name}
              >
                <span style={{ background: item.value }} />
              </button>
            ))}
          </div>
        </div>

        <aside className="offer-summary">
          <div className="offer-client-card">
            <h2>Déjà client Icom ?</h2>
            <p>Profitez des remises réservées aux clients.</p>
            <Link href="/callback">Se connecter</Link>
          </div>
          <div className="offer-config-card">
            <h2>Personnalisation</h2>
            <p>Configurez votre {product.brand} {product.name}</p>
            <span className="offer-available">● Disponible</span>

            <fieldset>
              <legend>Couleur — {color.name}</legend>
              <div className="offer-color-options">
                {product.colors.map((item) => (
                  <button
                    key={item.name}
                    type="button"
                    className={item.name === color.name ? "is-selected" : ""}
                    style={{ "--swatch": item.value } as CSSProperties}
                    onClick={() => setColor(item)}
                    aria-label={item.name}
                  />
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend>Stockage</legend>
              <div className="offer-storage-options">
                {product.storage.map((item) => (
                  <button
                    key={item}
                    type="button"
                    className={item === storage ? "is-selected" : ""}
                    onClick={() => setStorage(item)}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </fieldset>

            <div className="offer-price">
              <strong>{product.price}</strong>
              <small>{product.priceLabel}</small>
            </div>
            <Link className="offer-cta" href="/callback">Me faire rappeler pour cette offre</Link>
          </div>
        </aside>
      </section>
    </main>
  )
}
