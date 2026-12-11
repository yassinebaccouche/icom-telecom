import CategoryPage from "../components/website/CategoryPage"

export default function Page() {
  return <CategoryPage
    breadcrumb="TV"
    title="TV"
    intro="Sport, cinéma, jeunesse et divertissement pour toute la famille."
    cards={[
      { title: "TV avec Box", description: "Accédez aux chaînes TV depuis votre Box.", price: "Inclus", label: "TV", image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=900&q=88" },
      { title: "Options streaming", description: "Ajoutez les plateformes adaptées à vos envies.", price: "Selon option", label: "Streaming", image: "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?auto=format&fit=crop&w=900&q=88" },
    ]} />
}
