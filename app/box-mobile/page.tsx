import CategoryPage from "../components/website/CategoryPage"

export default function Page() {
  return <CategoryPage
    breadcrumb="Box + Mobile"
    title="Box + Mobile"
    intro="Réunissez Internet, téléphonie mobile et services Icom dans une seule offre."
    cards={[
      { title: "Fibre + 1 forfait mobile", description: "Une Box Fibre et un forfait 5G réunis.", price: "À partir de 44,99 € /mois", label: "Pack Icom", image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=88" },
      { title: "Box 5G + 2 forfaits", description: "Une solution rapide pour toute la maison.", price: "À partir de 49,99 € /mois", label: "Multi-lignes", image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=88" },
    ]} />
}
