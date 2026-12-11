import { Suspense } from "react"
import Image from "next/image"
import Link from "next/link"
import "../../contact.css"
import "../../components/website/styles/navigation.css"
import "../../components/website/styles/corporate.css"
import "../../components/website/styles/content.css"
import "../../components/website/styles/sections.css"
import "../../components/website/styles/business-light.css"
import Nav from "../../components/website/Nav"
import ChatBot from "../../components/website/ChatBot"
import Footer from "../../components/website/Footer"

const wording: Record<string, { title: string; kicker: string; intro: string; price: string; image: string; features?: string[]; badge?: string }> = {
  "box-internet": { title: "Box Internet", kicker: "Internet à la maison", intro: "Comparez les offres Internet adaptées à vos usages.", price: "À partir de 29,99 €/mois", badge: "Sans engagement", image: "/images/sections/fibre.webp", features: ["Fibre ou 5G", "WiFi haute performance", "Télévision disponible", "Assistance Icom"] },
  "forfait-mobile-5g": { title: "Forfait mobile 5G/5G+", kicker: "Téléphonie mobile", intro: "Choisissez un forfait 5G adapté à vos appels, SMS et données.", price: "À partir de 10,99 €/mois", badge: "Sans engagement", image: "/images/sections/mobile.webp", features: ["Appels illimités", "SMS illimités", "Accès 5G", "Gestion depuis l’espace client"] },
  "tous-les-telephones": { title: "Tous les téléphones", kicker: "Équipement mobile", intro: "Découvrez les smartphones compatibles avec les offres Icom.", price: "À partir de 1 €", image: "/images/offers/iphone-18-pro.jpg" },
  "box-mobile": { title: "Offres Box + Mobile", kicker: "Pack Icom", intro: "Associez votre Internet à un ou plusieurs forfaits mobiles.", price: "Offres sur mesure", image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=88" },
  "maison-securisee": { title: "Maison Sécurisée", kicker: "Protection du domicile", intro: "Surveillez et protégez votre maison avec des équipements connectés.", price: "À partir de 9 €/mois", image: "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=900&q=88" },
  "apple": { title: "Smartphones Apple", kicker: "Téléphones", intro: "Découvrez iPhone et les solutions de reprise Icom.", price: "À partir de 1 €", image: "/images/offers/iphone-18-pro.jpg" },
  "xiaomi": { title: "Smartphones Xiaomi", kicker: "Téléphones", intro: "Des smartphones performants et accessibles.", price: "À partir de 1 €", image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=900&q=88" },
  "samsung": { title: "Smartphones Samsung", kicker: "Téléphones", intro: "Explorez les smartphones Samsung compatibles.", price: "Offres disponibles", image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=900&q=88" },
  "camera-wifi": { title: "Caméra WiFi", kicker: "Maison connectée", intro: "Surveillez votre domicile à distance depuis votre téléphone.", price: "À partir de 39 €", image: "https://images.unsplash.com/photo-1557324232-b8917d3c3dcb?auto=format&fit=crop&w=900&q=88" },
  "detecteur-mouvement": { title: "Détecteur de mouvement", kicker: "Maison connectée", intro: "Recevez une alerte dès qu’un mouvement est détecté.", price: "À partir de 25 €", image: "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=900&q=88" },
  "detecteur-ouverture": { title: "Détecteur d’ouverture", kicker: "Maison connectée", intro: "Soyez informé à l’ouverture d’une porte ou d’une fenêtre.", price: "À partir de 19 €", image: "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=900&q=88" },
}

export function generateStaticParams() {
  return [
    "box-internet", "options-box", "box-decodeurs", "repetiteurs-wifi", "accessoires-box",
    "couverture-internet", "connexion-continue", "changer-d-offre", "demenagement-internet", "gerer-vos-options",
    "forfait-mobile-5g", "5g-chez-icom", "options-mobile", "couverture-reseau", "plus-smartphone",
    "remboursement", "esim", "carte-prepayee", "changer-d-offre-mobile", "gerer-options-mobile", "recharger-carte",
    "tous-les-telephones", "apple", "samsung", "xiaomi", "honor", "telephones-reconditionnes",
    "bons-plans-mobile", "telephone-a-1-euro", "pack-ado-protege", "montres-connectees",
    "lunettes-connectees", "coques-protections", "charge-stockage", "changer-de-telephone",
    "box-mobile", "client-mobile-une-box", "client-box-forfait-mobile", "icom-multi", "changer-operateur",
    "changer-appareil", "groupe-box-mobile", "partager-vos-gigas", "maison-securisee",
    "personnaliser-maison-securisee", "maison-connectee", "camera-wifi", "detecteur-mouvement",
    "detecteur-ouverture", "enrichir-votre-offre",
  ].map((slug) => ({ slug }))
}

function humanize(slug: string) {
  return slug
    .replace(/-/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase())
}

function inferContent(slug: string) {
  const title = humanize(slug)
  const mobile = /mobile|forfait|5g|esim|recharge|telephone|samsung|apple|xiaomi|honor|smartphone|roaming|remboursement|pack|montre|lunette|coque|charge|stockage/.test(slug)
  const fibre = /box|internet|fibre|wifi|decodeur|repetiteur|connexion|demenagement/.test(slug)
  const security = /maison|secur|camera|detecteur|ouverture|mouvement|sirene|alarme|badge|telecommande|central/.test(slug)
  const cyber = /cyber|securite|protection|sase|soc|edr|ddos/.test(slug)
  const network = /reseau|vpn|sd-wan|ethernet|couverture|cloud|datacenter|hebergement|sauvegarde/.test(slug)

  if (security) {
    return {
      title,
      kicker: "Maison Sécurisée",
      intro: `Découvrez ${title.toLowerCase()}, un équipement conçu pour surveiller et protéger votre domicile.`,
      price: "À partir de 19 €",
      image: /camera/.test(slug) ? "/images/sections/camera.webp" : "/images/sections/centrale.webp",
      features: ["Installation accompagnée", "Application mobile", "Alertes en temps réel", "Sans engagement"],
    }
  }
  if (mobile) {
    return {
      title,
      kicker: "Téléphonie mobile",
      intro: `Découvrez les options Icom pour ${title.toLowerCase()}, avec une solution adaptée aux professionnels et particuliers.`,
      price: "À partir de 10,99 €/mois",
      image: "/images/sections/mobile.webp",
      features: ["Forfaits 5G", "Gestion centralisée", "International", "Assistance 24/7"],
    }
  }
  if (cyber) {
    return {
      title,
      kicker: "Cybersécurité",
      intro: `Protégez vos terminaux, vos données et vos applications avec ${title.toLowerCase()}.`,
      price: "Sur devis",
      image: "/images/sections/cyber.webp",
      features: ["Protection des terminaux", "Sécurité des réseaux", "Réponse aux menaces", "Accompagnement expert"],
    }
  }
  if (network) {
    return {
      title,
      kicker: "Réseaux & Cloud",
      intro: `Interconnectez vos sites et sécurisez vos usages avec ${title.toLowerCase()}.`,
      price: "Sur devis",
      image: /cloud|datacenter|hebergement|sauvegarde/.test(slug) ? "/images/sections/cloud.webp" : "/images/sections/reseaux.webp",
      features: ["Déploiement sécurisé", "Haute disponibilité", "Support dédié", "Évolutivité"],
    }
  }
  if (fibre) {
    return {
      title,
      kicker: "Internet à la maison",
      intro: `Découvrez ${title.toLowerCase()}, avec une connexion adaptée à vos usages.`,
      price: "À partir de 29,99 €/mois",
      image: "/images/sections/fibre.webp",
      features: ["Fibre ou 5G", "WiFi performant", "Installation assistée", "Offre sans surprise"],
    }
  }
  return {
    title,
    kicker: "Offres Icom",
    intro: `Découvrez les options disponibles pour ${title.toLowerCase()}.`,
    price: "Offre sur mesure",
    image: "/images/sections/fibre.webp",
    features: ["Solution adaptée", "Conseil personnalisé", "Installation assistée", "Sans surprise"],
  }
}

async function SectionContent({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const content = wording[slug] ?? inferContent(slug)
  const features = content.features ?? ["Solution adaptée", "Conseil personnalisé", "Installation assistée", "Sans surprise"]
  const isMaison = ["maison-securisee", "personnaliser-maison-securisee", "maison-connectee", "camera-wifi", "detecteur-mouvement", "detecteur-ouverture", "enrichir-votre-offre"].includes(slug)
  const isBoxInternet = ["box-internet", "options-box"].includes(slug)
  const isMobile = /forfait|mobile|5g|esim|roaming|remboursement|recharge|carte-prepayee|couverture-reseau|plus-smartphone/.test(slug)
  const isPhones = /telephone|phone|samsung|apple|xiaomi|honor|telephone-reconditionnes|bons-plans-mobile|pack-ado-protege|montre|lunette|coque|charge-stockage/.test(slug)
  const isBoxMobile = /box-mobile|client-mobile|client-box|icom-multi|partager-vos-gigas|groupe-box/.test(slug)

  return (
    <div className="telecom-site">
      <Nav />
      <main className="category-page">
        <div className="catalog-breadcrumb">
          <Link href="/">Accueil</Link><span>/</span><strong>{content.title}</strong>
        </div>

      {isMaison ? (
        <>
          <section className="secure-offer-heading">
            <div>
              {content.badge && <span className="secure-badge">{content.badge}</span>}
              <span className="secure-rebate">Deja client Box ? -5 €/mois</span>
            </div>
            <h1>Personnaliser votre {content.title}</h1>
            <p>{content.intro}</p>
          </section>
          <section className="secure-config-layout">
            <div className="secure-gallery">
              <button type="button" aria-label="Produit précédent">‹</button>
              <div className="secure-product-image">
                <Image src={content.image} alt={content.title} fill sizes="(max-width: 900px) 90vw, 52vw" />
              </div>
              <button type="button" aria-label="Produit suivant">›</button>
              <div className="secure-thumbnails">
                {["Centrale", "Caméra", "Mouvement", "Ouverture"].map((item) => <span key={item}>{item}</span>)}
              </div>
            </div>
            <aside className="secure-summary">
              <div className="secure-client-card">
                <h2>Déjà client Icom ?</h2>
                <p>Réduction de 5 €/mois avec votre abonnement Box.</p>
                <Link href="/callback">Se connecter</Link>
              </div>
              <div className="secure-pack-card">
                <span>Sans engagement</span>
                <h2>Pack alerte vidéo</h2>
                <p>Équipements essentiels inclus :</p>
                <ul>
                  <li>Centrale de sécurité <strong>1</strong></li>
                  <li>Caméra WiFi <strong>1</strong></li>
                  <li>Détecteur de mouvement <strong>1</strong></li>
                  <li>Détecteur d’ouverture <strong>2</strong></li>
                </ul>
                <div className="secure-accessories">
                  {[
                    ["Sirène intérieure", "39 €"],
                    ["Clavier et badges", "49 €"],
                    ["Télécommande", "19 €"],
                    ["Détecteur de fumée", "99 €"],
                    ["Caméra WiFi", "39 €"],
                  ].map(([name, price]) => (
                    <div key={name}><span>{name}</span><strong>{price}</strong><button type="button" aria-label={`Ajouter ${name}`}>+</button></div>
                  ))}
                </div>
                <strong className="secure-price">{content.price}</strong>
                <Link className="secure-cta" href="/callback">Continuer ma configuration</Link>
              </div>
            </aside>
          </section>
        </>
      ) : isBoxInternet ? (
        <>
          <section className="box-page-heading">
            <div className="box-client-banner">
              <strong>Déjà client Icom ?</strong>
              <span>Profitez des remises réservées aux clients.</span>
              <Link href="/callback">Se connecter</Link>
            </div>
            <h1>Box Internet</h1>
          </section>

          <section className="box-advantages">
            <h2>Les avantages des offres Box Icom</h2>
            <div className="box-advantages-grid">
              <article className="box-feature-main">
                <span className="wifi-mark">WiFi 7 <small>Certifié</small></span>
                <div>
                  <h3>Une connexion pensée pour toute la maison</h3>
                  <p>Une Box performante, un réseau WiFi 7 et une expérience simple pour vos appareils, votre télévision et vos usages professionnels.</p>
                  <Link href="/callback">Découvrir la Box</Link>
                </div>
              </article>
              <article>
                <span className="box-feature-icon">IP</span>
                <h3>Une navigation protégée</h3>
                <p>Des options de sécurité pour protéger vos appareils connectés et garder le contrôle sur votre réseau.</p>
                <Link href="/callback">En savoir plus</Link>
              </article>
              <article>
                <span className="box-feature-icon">TV</span>
                <h3>Une expérience TV complète</h3>
                <p>Accédez à vos chaînes, plateformes et services TV depuis une interface claire et intuitive.</p>
                <Link href="/callback">Découvrir les services TV</Link>
              </article>
            </div>
          </section>

          <section className="box-multi">
            <h2>Icom Multi : pour multiplier vos avantages</h2>
            <div className="box-multi-card">
              <div className="box-multi-menu">
                <strong>Icom Multi</strong>
                <span>Avec une Box Icom, économisez sur vos autres offres</span>
                <div><b>+ 1 forfait mobile</b><small>jusqu’à -8 €/mois</small></div>
                <div><b>+ 2 forfaits mobiles</b><small>jusqu’à -16 €/mois</small></div>
                <div><b>+ Maison Sécurisée</b><small>-5 €/mois</small></div>
              </div>
              <div className="box-multi-copy">
                <h3>Faites des économies et partagez vos usages</h3>
                <h4>Économies</h4>
                <p>Réduisez vos abonnements chaque mois avec un même espace client.</p>
                <h4>Partage de gigas</h4>
                <p>Partagez jusqu’à 100 Go selon vos besoins et les options de votre groupe Icom Multi.</p>
                <Link href="/callback">Découvrir les avantages Icom Multi</Link>
                <details>
                  <summary>Transcription des avantages</summary>
                  <p>Les remises Icom Multi sont calculées selon les offres actives sur votre compte.</p>
                </details>
              </div>
            </div>
          </section>

          <section className="box-support">
            <h2>Icom vous accompagne</h2>
            <div className="box-support-grid">
              <article><span>↗</span><h3>Vous changez d’opérateur internet ?</h3><p>Nous vous aidons pour la résiliation et la reprise de votre ancien contrat.</p><Link href="/callback">Découvrir les démarches</Link></article>
              <article><span>⌂</span><h3>Vous déménagez ?</h3><p>Transportez votre offre ou programmez l’installation de votre nouvelle adresse.</p><Link href="/callback">Préparer mon déménagement</Link></article>
              <article><span>#</span><h3>Vous gardez votre numéro ?</h3><p>Choisissez la portabilité et conservez votre numéro fixe ou mobile.</p><Link href="/callback">Changer d’opérateur</Link></article>
            </div>
          </section>

          <section className="box-reviews">
            <h2>Les avis de nos clients</h2>
            <div className="box-reviews-grid">
              {[["4,3/5", "Installation simple", "Excellent"], ["4,7/5", "Connexion stable", "Très satisfait"], ["4,5/5", "Service efficace", "Conseils utiles"]].map(([score, title, label]) => (
                <article key={title}>
                  <strong>{score} ★★★★★</strong>
                  <h3>{title}</h3>
                  <p>{label}</p>
                </article>
              ))}
            </div>
            <Link className="box-reviews-button" href="/callback">Voir tous les avis</Link>
          </section>

          <section className="box-newsletter">
            <h2>Ne manquez plus jamais une bonne offre</h2>
            <form>
              <input type="email" placeholder="Adresse e-mail" aria-label="Adresse e-mail" />
              <button type="submit">Je m’abonne</button>
            </form>
            <p>Recevez les nouveautés Icom, nos conseils et nos offres réservées.</p>
          </section>
        </>
      ) : (
        <>
          {isPhones ? (
            <>
              <section className="phone-page-heading">
                <div><span>{content.kicker}</span><h1>{content.title}</h1><p>{content.intro}</p></div>
                <div className="phone-filter-row">
                  {["Tous les téléphones", "Apple", "Samsung", "Xiaomi", "Honor"].map((filter) => (
                    <Link key={filter} href={filter === "Apple" ? "/sections/apple" : filter === "Samsung" ? "/sections/samsung" : filter === "Xiaomi" ? "/sections/xiaomi" : filter === "Honor" ? "/sections/honor" : "/sections/tous-les-telephones"}>{filter}</Link>
                  ))}
                </div>
              </section>
              <section className="phone-product-grid">
                {[
                  { name: "iPhone 18 Pro", brand: "Apple", price: "200 € de remise", image: "/images/offers/iphone-18-pro.jpg", href: "/offers/iphone-18-pro" },
                  { name: "Galaxy Z Series", brand: "Samsung", price: "Offre reprise", image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=900&q=88", href: "/callback" },
                  { name: "REDMI 17 Pro", brand: "Xiaomi", price: "À partir de 1 €", image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=900&q=88", href: "/offers/redmi-17-pro" },
                ].map((phone) => (
                  <article className="phone-product-card" key={phone.name}>
                    <div className="phone-product-image"><Image src={phone.image} alt={phone.name} fill sizes="(max-width: 700px) 100vw, 33vw" /><span>{phone.brand}</span></div>
                    <div className="phone-product-copy"><small>{phone.brand}</small><h2>{phone.name}</h2><strong>{phone.price}</strong><Link href={phone.href}>Découvrir</Link></div>
                  </article>
                ))}
              </section>
              <section className="phone-benefits">
                {["Garantie jusqu’à 3 ans", "Reprise de votre ancien mobile", "Livraison offerte", "Assistance Icom"].map((benefit, index) => (
                  <div key={benefit}><span>0{index + 1}</span><strong>{benefit}</strong></div>
                ))}
              </section>
            </>
          ) : isMobile ? (
            <>
              <section className="mobile-page-heading">
                <div><span>{content.kicker}</span><h1>{content.title}</h1><p>{content.intro}</p><Link href="/callback">Voir les forfaits</Link></div>
                <article><span>PROMO</span><h2>Forfait mobile 5G</h2><strong>À partir de 10,99 €<small>/mois</small></strong><p>Appels, SMS et données adaptés à vos usages.</p><Link href="/callback">Découvrir</Link></article>
              </section>
              <section className="mobile-plan-grid">
                {[["60 Go", "10,99 €/mois", "Forfait essentiel"], ["100 Go", "14,99 €/mois", "Forfait flexible"], ["Illimité", "19,99 €/mois", "Forfait complet"]].map(([data, price, title]) => (
                  <article key={title}><span>{title}</span><h2>{data}</h2><strong>{price}</strong><ul><li>Appels illimités</li><li>SMS illimités</li><li>Accès 5G</li></ul><Link href="/callback">Choisir ce forfait</Link></article>
                ))}
              </section>
              <section className="mobile-benefits">
                {features.map((feature, index) => <div key={feature}><span>0{index + 1}</span><strong>{feature}</strong></div>)}
              </section>
            </>
          ) : isBoxMobile ? (
            <>
              <section className="bundle-page-heading">
                <span>{content.kicker}</span>
                <h1>{content.title}</h1>
                <p>{content.intro}</p>
              </section>
              <section className="bundle-offers">
                {[["Internet + 1 mobile", "À partir de 44,99 €/mois"], ["Internet + 2 mobiles", "À partir de 59,99 €/mois"]].map(([title, price]) => (
                  <article key={title}><span>Pack Icom</span><h2>{title}</h2><p>Fibre ou Box 5G avec forfaits mobiles adaptés.</p><strong>{price}</strong><Link href="/callback">Composer mon pack</Link></article>
                ))}
              </section>
            </>
          ) : (
            <>
              <section className="data-page-heading">
                <span>{content.kicker}</span>
                <h1>{content.title}</h1>
                <p>{content.intro}</p>
                <Link href="/contact">Contacter un expert</Link>
              </section>
              <section className="section-feature-strip">
                {features.map((feature, index) => (
                  <div key={feature}><span>0{index + 1}</span><strong>{feature}</strong></div>
                ))}
              </section>
              <section className="category-grid">
                {[0, 1, 2].map((index) => (
                  <article className="category-card" key={index}>
                    <div className="category-card-image"><div className="section-card-placeholder" /><span>{index === 0 ? content.badge ?? "Offre" : index === 1 ? "Conseil" : "Assistance"}</span></div>
                    <div className="category-card-copy">
                      <h2>{index === 0 ? content.title : index === 1 ? "Avec accompagnement Icom" : "Besoin d’aide ?"}</h2>
                      <p>{index === 0 ? content.intro : index === 1 ? "Installation, configuration et suivi adaptés." : "Un conseiller vous aide à choisir la bonne solution."}</p>
                      <strong>{index === 0 ? content.price : index === 1 ? "Sur devis" : "Rappel gratuit"}</strong>
                      <Link href={index === 2 ? "/callback" : "/contact"}>{index === 2 ? "Demander un rappel" : "Découvrir l’offre"}</Link>
                    </div>
                  </article>
                ))}
              </section>
            </>
          )}
        </>
      )}
      </main>
      <Footer />
      <ChatBot />
    </div>
  )
}

export default function SectionPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  return (
    <Suspense fallback={<main className="category-page" />}>
      <SectionContent params={params} />
    </Suspense>
  )
}
