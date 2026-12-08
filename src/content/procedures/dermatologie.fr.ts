import type { Procedure } from "./types";

export const procedures: Procedure[] = [
  {
    slug: "chirurgie-dermatologique",
    category: "chirurgie-dermatologique",
    title: "Chirurgie dermatologique",
    excerpt:
      "La chirurgie dermatologique excise les lésions cutanées bénignes ou suspectes et reconstruit le site opéré.",
    image: "/images/chirurgie-dermatologique.webp",
    imageAlt:
      "Examen clinique de la peau en chirurgie dermatologique",
    featured: true,
    practical: {
      duration: "20 minutes à 1 h 30",
      anesthesia: "Anesthésie locale, parfois sédation",
      setting: "Bloc opératoire ou salle de soin, ambulatoire",
      results:
        "Lésion retirée et site opéré cicatrisé, contrôle à 3 et 12 mois",
    },
    sections: [
      {
        id: "overview",
        title: "Présentation",
        paragraphs: [
          "La chirurgie dermatologique consiste à retirer une lésion cutanée — nevus, kyste, lipome, verrue, tumeur — et à refermer proprement le site opéré. Elle s'inscrit dans une démarche de diagnostic : une lésion est d'abord analysée, et c'est le résultat de l'analyse anatomopathologique qui détermine la largeur de l'exérèse et la surveillance.",
          "Le geste est généralement simple, rapide et peu cicatriciel, mais il exige la même rigueur que toute autre chirurgie.",
        ],
      },
      {
        id: "intervention",
        title: "En quoi consiste l'intervention",
        paragraphs: [
          "La lésion est excisée en tenant compte des marges de sécurité adaptées à son type. Le tissu sous-jacent est suturé avec un fil fin, et un pansement protecteur est posé.",
        ],
        list: [
          "Exérèse de la lésion avec marge de sécurité adaptée",
          "Reconstruction du site opéré par suture fine",
          "Envoi de la pièce pour analyse anatomopathologique",
          "Contrôle de la cicatrice à 3 mois et à 12 mois",
        ],
      },
      {
        id: "indications",
        title: "Indications",
        list: [
          "Nevi pigmentaires changeant de taille, de couleur ou de forme",
          "Kystes, lipomes et autres tuméfactions bénignes",
          "Verruches résistantes aux traitements médicaux",
          "Lésions chroniques irritatives ou récidivant après rupture",
          "Grains de beauté esthétique à retirer",
          "Suspicion de lésion cutanée maligne",
        ],
      },
      {
        id: "consultation",
        title: "La consultation",
        paragraphs: [
          "L'examen clinique de la peau est complet : chaque lésion est examinée, photographiée et décrite. Le chirurgien recherche les signes d'alerte — évolution rapide, asymétrie, bord irrégulier, changement de couleur, saignement.",
          "Une biopsie peut être réalisée lors de la consultation si la lésion le nécessite, avant toute exérèse complète.",
        ],
      },
      {
        id: "preparation",
        title: "Préparation et suites",
        list: [
          "Bilan pré-opératoire et consultation d'anesthésie",
          "Arrêt de l'aspirine et des anticoagulants sur avis médical",
          "Nettoyage de la zone et rasage si indiqué",
          "Information sur l'analyse anatomopathologique et son délai",
          "Protocole de soins à appliquer après l'intervention",
        ],
      },
      {
        id: "recovery",
        title: "Récupération",
        paragraphs: [
          "La peau est sensible et légèrement gonflée pendant 48 à 72 heures. Les fils sont retirés entre cinq et dix jours, ou sont résorbables.",
          "La reprise des activités est immédiate. Le résultat de l'analyse anatomopathologique est transmis et expliqué au patient.",
        ],
      },
      {
        id: "risks",
        title: "Risques et limites",
        paragraphs: [
          "Les risques sont l'hématome, l'infection, l'ouverture de la cicatrice, une cicatrice hypertrophique ou atrophique et, plus rarement, une lésion de structures sous-jacentes lors de l'exérèse d'une lésion profonde.",
          "Le principal risque à long terme est la récidive : une surveillance clinique est programmée à 3 mois, 6 mois et 12 mois.",
        ],
        list: [
          "Récidive de la lésion si l'exérèse est incomplète",
          "Cicatrice visible, surtout sur le thorax et le dos",
          "Hyperpigmentation ou hypopigmentation de la zone cicatricielle",
          "Retard de cicatrisation chez le fumeur et le diabétique",
        ],
      },
    ],
    faqs: [
      {
        question: "L'ablation est-elle douloureuse ?",
        answer:
          "L'exérèse est réalisée sous anesthésie locale : le geste est indolore. Les suites comportent une sensibilité locale et un gonflement modéré pendant quelques jours.",
      },
      {
        question: "Toute lésion doit-elle être retirée ?",
        answer:
          "Non. L'indication dépend de la nature de la lésion, de son évolution et de la préoccupation esthétique. Certains nevi sont simplement surveillés, d'autres sont exérésés pour raison diagnostique. La décision est toujours clinique.",
      },
      {
        question: "Combien de temps faut-il pour le résultat de l'analyse ?",
        answer:
          "L'analyse anatomopathologique est généralement disponible en quelques jours. Elle conditionne la suite de la prise en charge : surveillance simple ou traitement complémentaire.",
      },
      {
        question: "La cicatrice est-elle visible ?",
        answer:
          "La qualité de la cicatrice dépend de la tension, de la localisation et de la peau du patient. Sur le visage et le cuir chevelu, elle est généralement discrète. Une reprise de cicatrice est possible si nécessaire.",
      },
    ],
    seo: {
      title: "Chirurgie dermatologique à Monastir",
      description:
        "Chirurgie dermatologique : exérèse de lésions cutanées, analyse anatomopathologique, soins et risques. Dr Mehdi Ben Aicha, Monastir.",
    },
  },
  {
    slug: "chirurgie-tumorale-peau",
    category: "chirurgie-dermatologique",
    title: "Chirurgie tumorale de la peau",
    excerpt:
      "Exérèse des tumeurs cutanées avec marges de sécurité, suivie d'une reconstruction et d'une surveillance prolongée.",
    image: "/images/chirurgie-tumorale-peau.webp",
    imageAlt:
      "Chirurgie tumorale de la peau : examen et exérèse",
    featured: false,
    practical: {
      duration: "30 minutes à 2 heures",
      anesthesia: "Anesthésie locale ou anesthésie générale",
      setting: "Bloc opératoire, ambulatoire ou hospitalisation courte",
      results:
        "Tumeur retirée avec marge de sécurité, surveillance sur plusieurs années",
    },
    sections: [
      {
        id: "overview",
        title: "Présentation",
        paragraphs: [
          "La chirurgie tumorale de la peau concerne l'exérèse des tumeurs cutanées : carcinomes basocellulaires et épidermoïdes, mélanomes, tumeurs annexielles. Le principe est simple et rigoureux : retirer la tumeur avec une marge de tissu sain, puis reconstruire le site opéré.",
          "La reconstruction — suture directe, lambeau ou greffe — dépend de l'étendue de la perte de substance et de sa localisation. La surveillance est essentielle, car un cancer cutané peut récidiver ou produire de nouvelles lésions.",
        ],
      },
      {
        id: "intervention",
        title: "En quoi consiste l'intervention",
        paragraphs: [
          "La tumeur est excisée avec une marge de sécurité adaptée à son type histologique et à son staging. La reconstruction est réalisée dans le même temps ou en différé, selon la localisation et l'importance du déficit.",
          "Un curage ganglionnaire peut être discuté pour certaines tumeurs, en collaboration avec les équipes de chirurgie générale et d'oncologie.",
        ],
        list: [
          "Exérèse de la tumeur avec marge de sécurité",
          "Reconstruction du site opéré : suture, lambeau ou greffe",
          "Analyse anatomopathologique complète",
          "Surveillance clinique et dermatoscopique programmée",
        ],
      },
      {
        id: "indications",
        title: "Indications",
        list: [
          "Carcinome basocellulaire ou épidermoïde confirmé ou fortement suspecté",
          "Mélanome cutané : exérèse et staging",
          "Tumeur annexielle du cuir chevelu ou de la face",
          "Lésion tumourale de grande taille",
          "Carcinome survenant sur une lésion chronique ou une zone irradiée",
          "Greffe de peau après exérèse étendue",
        ],
      },
      {
        id: "consultation",
        title: "La consultation",
        paragraphs: [
          "L'examen de la tumeur et de son extension (profondeur, mobilité, adénopathies) est complet, souvent complété par une échographie ou une dermatoscopie. Le bilan anatomopathologique est le plus souvent déjà disponible.",
          "Le chirurgien explique la nécessité de la marge de sécurité, les options de reconstruction et l'importance de la surveillance à long terme.",
        ],
      },
      {
        id: "preparation",
        title: "Préparation et suites",
        list: [
          "Bilan pré-opératoire et consultation d'anesthésie",
          "Arrêt de l'aspirine et des anticoagulants sur avis médical",
          "Arrêt du tabac : il conditionne la cicatrisation et la reconstruction",
          "Photographies de référence de la lésion",
        ],
      },
      {
        id: "recovery",
        title: "Récupération",
        paragraphs: [
          "Les suites dépendent de l'étendue de l'exérèse : suture simple ou pansement de greffe. Les fils sont retirés entre dix et quinze jours, ou sont résorbables.",
          "Une consultation de contrôle est programmée pour le résultat anatomopathologique et la surveillance de la cicatrice.",
        ],
      },
      {
        id: "risks",
        title: "Risques et limites",
        paragraphs: [
          "Les risques sont l'hématome, l'infection, la nécrose d'un lambeau ou d'une greffe, l'ouverture de la cicatrice, une infection de la zone donneuse et une lymphorrhée après curage.",
          "La récidive locale et l'apparition de nouvelles tumeurs restent possibles, ce qui rend la surveillance au long cours indispensable.",
        ],
        list: [
          "Récidive locale en cas de marge insuffisante",
          "Nécrose ou infection d'un lambeau ou d'une greffe",
          "Trouble de la sensibilité de la zone opérée",
          "Cicatrices définitives après reconstruction",
        ],
      },
    ],
    faqs: [
      {
        question: "Pourquoi exciser avec une marge ?",
        answer:
          "La marge de tissu sain autour de la tumeur réduit le risque de récidive locale. Son étendue dépend du type de cancer cutané, de sa profondeur et des recommandations de la spécialité.",
      },
      {
        question: "La reconstruction est-elle immédiate ?",
        answer:
          "Dans la majorité des cas, elle est réalisée dans le même temps opératoire. Selon la taille de la perte de substance et sa localisation, un lambeau ou une greffe peut être nécessaire.",
      },
      {
        question: "Quelle surveillance après une chirurgie tumorale ?",
        answer:
          "Un contrôle clinique et dermatoscopique est programmé selon le type de tumeur, généralement tous les 6 à 12 mois, avec un examen complet de la peau à chaque visite.",
      },
      {
        question: "Une tumeur cutanée peut-elle éviter la chirurgie ?",
        answer:
          "Certaines lésions superficielles peuvent être prises en charge par des traitements non chirurgicaux, mais la tumeur doit d'abord être identifiée. Le diagnostic histologique reste la référence.",
      },
    ],
    seo: {
      title: "Chirurgie tumorale de la peau à Monastir",
      description:
        "Chirurgie tumorale cutanée : exérèse avec marge de sécurité, reconstruction et surveillance. Dr Mehdi Ben Aicha, Monastir, Tunisie.",
    },
  },
];

export default procedures;
