import CategoryPage from "../components/website/CategoryPage"

export default function Page() {
  return <CategoryPage
    breadcrumb="Forfaits mobile"
    title="Forfaits mobile"
    intro="Des forfaits 5G adaptés à vos usages, avec ou sans engagement."
    cards={[
      { title: "Forfait 60 Go 5G", description: "60 Go pour profiter de vos usages partout.", price: "10,99 € /mois", label: "Spécial offre", image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=88" },
      { title: "Forfait illimité 5G+", description: "Appels, SMS et usages illimités en France.", price: "19,99 € /mois", label: "Illimité", image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=88" },
    ]} />
}
