import Image from "next/image"
import Link from "next/link"
import "../../contact.css"

const products = [
  { name: "Détecteur de fumée", price: "35 €", rating: "3/5", badge: "Nouveau", image: "https://static.s-sfr.fr/media/catalogue/article/accessoire/e2y1e1u9/852792-1-DETECTEURFUMEE-top1_350x350.jpg" },
  { name: "Télécommande noire", price: "19 €", rating: "3/5", image: "https://static.s-sfr.fr/media/catalogue/article/accessoire/nvzrcwhc/852552-1-Telecommande-noire_350x350px.jpg" },
  { name: "Sirène intérieure", price: "39 €", rating: "3/5", image: "https://static.s-sfr.fr/media/catalogue/article/accessoire/lvd8zl9k/852439-1-Sirene-Interieure_350x350.jpg" },
  { name: "Clavier et badges", price: "49 €", rating: "4/5", image: "https://static.s-sfr.fr/media/catalogue/article/accessoire/hqjvn3wj/852442-1-Clavier-et-badges_350x3502.jpg" },
  { name: "Sirène extérieure", price: "99 €", rating: "4/5", image: "https://static.s-sfr.fr/media/catalogue/article/accessoire/sirex/852449-1-SIRENE-EXT_350x3502.jpg" },
  { name: "Détecteur de mouvement", price: "25 €", rating: "3/5", rebate: "10 € remboursés", image: "https://static.s-sfr.fr/media/catalogue/article/accessoire/tpexwjjd/852445-detecteurdemouvement_350x350px.jpg" },
  { name: "Caméra WiFi", price: "39 €", rating: "3/5", rebate: "10 € remboursés", image: "https://static.s-sfr.fr/media/catalogue/article/accessoire/eabpjgce/852440-1-Camera-Wifi_350x350.jpg" },
  { name: "Piles Rechargeables Force Power USB-C AAA", price: "24,99 €", rating: "", badge: "Nouveau", image: "https://static.s-sfr.fr/media/catalogue/article/accessoire/eabpjgce/622462-1-PilesRechargeablesForcePowerUSBC_AAA_350x350.png" },
  { name: "Télécommande blanche", price: "19 €", rating: "3/5", image: "https://static.s-sfr.fr/media/catalogue/article/accessoire/xdfzxu9d/852447-1-Telecommande-blanche_350x350px.jpg" },
  { name: "Détecteur d’ouverture", price: "19 €", rating: "4/5", image: "https://static.s-sfr.fr/media/catalogue/article/accessoire/xw3r12/852443-1-Centre-Securite_350x3502.jpg" },
]

export default function MaisonConnecteePage() {
  return (
    <main className="catalog-page">
      <header className="catalog-header">
        <Link className="contact-brand" href="/">
          <Image src="/images/icom-logo.jpg" alt="" width={34} height={34} priority />
          Icom Telecom<sup>®</sup>
        </Link>
        <nav aria-label="Navigation maison connectée">
          <Link href="/#offers">Offres</Link>
          <Link href="/#services">Téléphones</Link>
          <Link href="/accessoires/maison-connectee" className="is-active">Maison connectée</Link>
          <Link href="/callback">Aide</Link>
        </nav>
        <Link className="contact-back" href="/#offers">Retour aux offres ↑</Link>
      </header>

      <div className="catalog-breadcrumb">
        <Link href="/">Accueil</Link><span>/</span>
        <Link href="/#offers">Accessoires</Link><span>/</span>
        <strong>Maison connectée</strong>
      </div>

      <section className="catalog-layout">
        <aside className="catalog-filters">
          <button type="button">Réinitialiser les filtres</button>
          <h2>Filtrer</h2>
          <fieldset>
            <legend>Types</legend>
            <label><input type="checkbox" /> Maison Sécurisée</label>
            <label><input type="checkbox" /> Piles rechargeables</label>
          </fieldset>
          <fieldset>
            <legend>Marques</legend>
            <label><input type="checkbox" /> Icom</label>
            <label><input type="checkbox" /> Force Power</label>
          </fieldset>
          <fieldset>
            <legend>Prix</legend>
            <label><input type="checkbox" /> 0 à 199 €</label>
            <label><input type="checkbox" /> 200 € à 399 €</label>
            <label><input type="checkbox" /> 400 € et plus</label>
          </fieldset>
          <button type="button" className="catalog-filter-submit">Appliquer les filtres</button>
        </aside>

        <div className="catalog-results">
          <div className="catalog-title">
            <div>
              <span>Maison connectée</span>
              <h1>Maison connectée</h1>
            </div>
            <strong>{products.length} produits</strong>
          </div>
          <div className="catalog-grid">
            {products.map((product) => (
              <article className="catalog-card" key={product.name}>
                {product.badge && <span className="catalog-badge">{product.badge}</span>}
                {product.rebate && <span className="catalog-rebate">{product.rebate}</span>}
                <div className="catalog-card-image">
                  <Image src={product.image} alt={product.name} fill sizes="(max-width: 700px) 50vw, 25vw" />
                </div>
                <span className="catalog-brand">ICOM</span>
                <h2>{product.name}</h2>
                {product.rating && <p className="catalog-rating"><strong>{product.rating}</strong> <span>★</span></p>}
                <strong className="catalog-price">{product.price}</strong>
                <button type="button">Ajouter au panier</button>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
