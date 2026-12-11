import CategoryPage from "../components/website/CategoryPage"

export default function Page() {
  return <CategoryPage
    breadcrumb="Box Internet"
    title="Box Internet"
    intro="Fibre, WiFi et télévision pour connecter toute la maison."
    cards={[
      { title: "Fibre avec Box", description: "Internet très haut débit jusqu’à 2 Gb/s.", price: "36,99 € /mois", label: "Fibre", image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=88" },
      { title: "Box 5G", description: "Une connexion 5G rapide sans ligne fixe.", price: "29,99 € /mois", label: "Sans engagement", image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=88" },
    ]} />
}
