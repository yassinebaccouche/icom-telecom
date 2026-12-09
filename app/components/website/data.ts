export type Service = "Mobile" | "Home" | "Business";

export const services: Record<Service, {
  tag: string;
  title: string;
  text: string;
  features: string[];
  detail: string;
}> = {
  Mobile: {
    tag: "VOTRE MONDE. AU CREUX DE LA MAIN.",
    title: "La vie avance.\nAvancez avec elle.",
    text: "Des trajets du matin aux moments précieux à partager. Une connexion mobile qui vous accompagne partout.",
    features: ["Connexion prête pour la 5G", "Options de données adaptées", "Conservez votre numéro"],
    detail: "Une offre mobile est idéale pour rester connecté en déplacement. Renseignez-vous sur les volumes de données, les appareils compatibles, l’itinérance et la disponibilité locale.",
  },
  Home: {
    tag: "PLUS DE PLACE POUR CE QUI COMPTE.",
    title: "À la maison, sans\nralentissement.",
    text: "Vos soirées cinéma. Vos grandes idées. Vos prochaines parties. Réunissez tous vos usages avec une connectivité fibre pensée pour les foyers actifs.",
    features: ["Fibre optique", "Options Wi-Fi pour toute la maison", "Pensée pour plusieurs appareils"],
    detail: "La fibre est idéale pour le streaming, les jeux et le télétravail. Les débits disponibles, l’installation et les options Wi-Fi dépendent de votre adresse.",
  },
  Business: {
    tag: "VOTRE AMBITION. CONNECTÉE.",
    title: "Conçue pour la façon\ndont vous travaillez.",
    text: "Reliez vos équipes, vos lieux et vos projets. Nous fournissons également des équipes commerciales dédiées à la prospection, aux appels à froid et au développement de vos ventes.",
    features: ["Options de connectivité dédiée", "Équipes et sites interconnectés", "Prospection téléphonique et cold calls"],
    detail: "La connectivité professionnelle accompagne les équipes, les bureaux et les sites multiples. Accès dédié, réseau administré et continuité peuvent être adaptés à vos besoins.",
  },
};

export const faqs = [
  ["Que peut relier Icom Telecom ?", "Découvrez nos solutions mobiles pour vos déplacements, la fibre pour votre domicile et les réseaux professionnels pour votre entreprise."],
  ["Puis-je garder mon numéro mobile ?", "Le transfert de numéro est généralement possible lors d’un changement d’opérateur. Les modalités dépendent de votre opérateur actuel et de votre zone. Vérifiez les délais avant de changer."],
  ["Comment savoir si la fibre est disponible ?", "La disponibilité dépend de votre adresse et de votre logement. Une vérification précise est nécessaire avant toute installation. Cette maquette ne propose pas de test d’éligibilité en temps réel."],
  ["Icom Telecom propose-t-il des solutions professionnelles ?", "Notre offre professionnelle couvre la connectivité dédiée, les réseaux multisites et les équipes interconnectées. Consultez l’onglet Entreprises pour découvrir ces usages."],
];
