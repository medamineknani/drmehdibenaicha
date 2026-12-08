import type { FaqCategory, FaqEntry } from "./types";

export const faqCategories: FaqCategory[] = [
  { key: "first-consultation", label: "Première consultation" },
  { key: "surgery", label: "Chirurgie" },
  { key: "aesthetic-medicine", label: "Médecine esthétique" },
  { key: "preparation", label: "Préparation" },
  { key: "recovery", label: "Récupération" },
  { key: "follow-up", label: "Suivi" },
  { key: "booking", label: "Prise de rendez-vous" },
];

export const faqs: FaqEntry[] = [
  {
    category: "first-consultation",
    question: "Comment se passe une première consultation ?",
    answer:
      "Elle commence par l'écoute de votre demande, suivie d'un examen clinique complet. Le chirurgien expose ensuite les solutions possibles, leurs limites, la préparation attendue et la durée de récupération. Aucune décision n'est prise pendant ce premier rendez-vous.",
  },
  {
    category: "first-consultation",
    question: "Faut-il un bilan médical avant de venir ?",
    answer:
      "Un bilan pré-opératoire est systématiquement demandé avant toute intervention chirurgicale. Il est réalisé au cabinet ou dans l'établissement de votre choix, selon le type de geste.",
  },
  {
    category: "surgery",
    question: "Où sont réalisées les interventions ?",
    answer:
      "Les gestes de chirurgie ambulatoire sont réalisés au bloc, et les interventions plus lourdes nécessitent une hospitalisation courte. Le lieu exact est précisé avant chaque intervention.",
  },
  {
    category: "surgery",
    question: "Une intervention est-elle toujours définitive ?",
    answer:
      "Non. Les résultats évoluent sur plusieurs mois, et certains gestes peuvent demander un ajustement ou une reprise. Cette possibilité est expliquée dès la consultation.",
  },
  {
    category: "aesthetic-medicine",
    question: "Les injections sont-elles indolores ?",
    answer:
      "Une crème anesthésiante est généralement appliquée avant le geste. Une légère gêne peut être ressentie, mais elle reste brève et la reprise des activités est immédiate dans la plupart des cas.",
  },
  {
    category: "aesthetic-medicine",
    question: "Quelle est la fréquence des séances de complément ?",
    answer:
      "Elle dépend du produit, de la zone traitée et de l'objectif recherché. Un calendrier de maintenance vous est remis à l'issue de la première séance.",
  },
  {
    category: "preparation",
    question: "Le tabac affecte-t-il la cicatrisation ?",
    answer:
      "Oui, de manière importante. Le tabac réduit le débit sanguin cutané et multiplie le risque de complication, notamment pour les techniques de reconstruction par lambeau. L'arrêt avant l'intervention et pendant la convalescence est fermement recommandé.",
  },
  {
    category: "preparation",
    question: "Que faut-il apporter le jour de l'intervention ?",
    answer:
      "Une liste précise vous est remise : documents d'identité, bilan pré-opératoire, traitement habituel, prothèses ou lentilles de contact, et une tenue confortable. Le personnel vous rappelle les consignes la veille.",
  },
  {
    category: "recovery",
    question: "Combien de temps dure la récupération ?",
    answer:
      "Cela dépend de l'intervention. Une intervention de médecine esthétique demande rarement plus de quelques heures ; une chirurgie orthognatique ou reconstructrice s'étale sur plusieurs semaines, avec un résultat qui se stabilise sur des mois.",
  },
  {
    category: "recovery",
    question: "Les suites sont-elles douloureuses ?",
    answer:
      "La douleur est généralement bien contrôlée par l'antalgie habituelle. Une ordonnance de sortie vous est remise, avec des consignes de surveillance et les signes qui doivent alerter.",
  },
  {
    category: "follow-up",
    question: "Quels sont les signes qui doivent alerter ?",
    answer:
      "Fièvre, douleur en augmentation, saignement, écoulement inhabituel, rougeur diffuse ou modification de la couleur d'un lambeau : contactez le cabinet sans attendre. Les coordonnées figurent sur la page contact.",
  },
  {
    category: "follow-up",
    question: "Le suivi est-il compris dans le tarif ?",
    answer:
      "Les contrôles post-opératoires planifiés sont inclus. Les gestes complémentaires éventuels sont présentés et chiffrés avant d'être réalisés.",
  },
  {
    category: "booking",
    question: "Comment prendre rendez-vous ?",
    answer:
      "Le plus rapide est d'utiliser le formulaire de la page contact. Vous pouvez également écrire par WhatsApp ou par e-mail. Le cabinet vous recontacte pour confirmer le créneau.",
  },
  {
    category: "booking",
    question: "Peut-on annuler ou déplacer son rendez-vous ?",
    answer:
      "Oui, bien sûr. Un préavis court permet de libérer le créneau pour un autre patient. Un message sur WhatsApp ou un appel suffit.",
  },
  {
    category: "booking",
    question: "Le cabinet reçoit-il des patients de l'étranger ?",
    answer:
      "Oui. Le cabinet organise un parcours complet sur place et reste joignable à distance pour le suivi. Les demandes sont examinées avant de fixer un créneau.",
  },
];
