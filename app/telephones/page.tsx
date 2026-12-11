import CategoryPage from "../components/website/CategoryPage"

export default function Page() {
  return <CategoryPage
    breadcrumb="Téléphones"
    title="Téléphones"
    intro="Les derniers smartphones Apple, Samsung, Xiaomi et Honor."
    cards={[
      { title: "iPhone 18 Pro", description: "Performance, caméra Pro et autonomie.", price: "200 € de remise", label: "Apple", image: "/images/offers/iphone-18-pro.jpg", href: "/offers/iphone-18-pro" },
      { title: "Xiaomi REDMI 17 Pro", description: "Une grande autonomie à petit prix.", price: "À partir de 1 €", label: "Xiaomi", image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=900&q=88", href: "/offers/redmi-17-pro" },
      { title: "Samsung Galaxy", description: "Puissance, écran immersif et connectivité 5G.", price: "Offres disponibles", label: "Samsung", image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=900&q=88" },
    ]} />
}
