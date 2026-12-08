import type { Procedure } from "./types";

export const procedures: Procedure[] = [
  {
    slug: "chirurgie-reconstructrice",
    category: "chirurgie-reconstructrice",
    title: "Chirurgie reconstructrice",
    excerpt:
      "La chirurgie reconstructrice restitue la forme et la fonction altérées par une lésion, un traumatisme ou une chirurgie.",
    image: "/images/chirurgie-reconstructrice.webp",
    imageAlt:
      "Illustration de chirurgie reconstructrice cervico-faciale",
    featured: true,
    practical: {
      duration: "1 à 6 heures selon l'étendue",
      anesthesia: "Anesthésie générale",
      setting: "Bloc opératoire, avec hospitalisation",
      results:
        "Restauration progressive de la forme et de la fonction sur 3 à 12 mois",
    },
    sections: [
      {
        id: "overview",
        title: "Présentation",
        paragraphs: [
          "La chirurgie reconstructrice a pour objectif de restaurer une forme, une fonction ou un aspect altérés par une lésion traumatique, une exérèse étendue, un processus tumoral ou une complication de chirurgie.",
          "Elle mobilise l'analyse clinique, la connaissance de l'anatomie et des techniques de microchirurgie : lambeaux cutanés, fascio-musculaires, lambeaux libres et greffes. La reconstruction n'est jamais une improvisation : elle se planifie à partir de la perte de substance.",
        ],
      },
      {
        id: "intervention",
        title: "En quoi consiste l'intervention",
        paragraphs: [
          "L'intervention associe l'exérèse de la lésion, lorsqu'elle est présente, et la reconstruction du site. Le transfert de tissus — local, régional ou libre — est choisi selon le volume, la qualité des tissus disponibles et la vascularisation de la zone.",
        ],
        list: [
          "Analyse de la perte de substance et planification de la reconstruction",
          "Exérèse de la lésion si nécessaire",
          "Transfert de tissus : lambeau local, régional ou libre",
          "Reconstruction en un ou plusieurs temps opératoires",
        ],
      },
      {
        id: "indications",
        title: "Indications",
        list: [
          "Pertes de substance du visage et du cou après traumatisme",
          "Reconstruction après exérèse tumorale étendue",
          "Séquelles de brûlures ou de nécroses",
          "Déficits fonctionnels et esthétiques après chirurgie agressive",
          "Reconstruction du nez, de l'oreille, des lèvres et des paupières",
          "Complications et séquelles de chirurgie antérieure",
        ],
      },
      {
        id: "consultation",
        title: "La consultation",
        paragraphs: [
          "L'évaluation est exhaustive : examen de la lésion et des tissus voisins, évaluation du terrain du patient, recherche des facteurs de risque (tabac, diabète, corticothérapie), bilan vasculaire et discussion du projet thérapeutique.",
          "Le chirurgien explique les alternatives, la succession éventuelle de plusieurs temps opératoires, les résultats attendus et les limites du geste.",
        ],
      },
      {
        id: "preparation",
        title: "Préparation et suites",
        list: [
          "Bilan pré-opératoire complet, incluant bilan de coagulation et bilan infectieux",
          "Arrêt strict du tabac : il conditionne la prise des lambeaux",
          "Contrôle du diabète et de la nutrition",
          "Hospitalisation prévue et organisation du retour à domicile",
        ],
      },
      {
        id: "recovery",
        title: "Récupération",
        paragraphs: [
          "La surveillance post-opératoire est rapprochée, particulièrement pour les lambeaux : perfusion, température, aspect du transfert. Un protocole de surveillance rapprochée est mis en place.",
          "Les suites sont longues : œdème, ecchymoses et tensions ; l'aspect définitif se met en place sur plusieurs mois. Les soins infirmiers et les pansements sont parfois nécessaires.",
        ],
      },
      {
        id: "risks",
        title: "Risques et limites",
        paragraphs: [
          "Les risques majeurs sont la nécrose partielle ou totale d'un lambeau, l'infection, l'hématome compressif, la fistule et l'échec de l'anastomose vasculaire. Une reprise opératoire peut être nécessaire.",
          "Le tabac est le facteur de risque le plus important : il multiplie le risque d'échec des transferts de tissus.",
        ],
        list: [
          "Nécrose du lambeau : complication la plus grave",
          "Infection du site opéré et de la zone donneuse",
          "Retard de cicatrisation et reprise de pansements",
          "Résultats définitifs parfois perfectibles après plusieurs mois",
        ],
      },
    ],
    faqs: [
      {
        question: "La reconstruction se fait-elle en une seule intervention ?",
        answer:
          "Pas toujours. Certaines reconstructions nécessitent plusieurs temps opératoires, avec un intervalle de quelques semaines entre chaque étape. Le plan thérapeutique est détaillé en consultation.",
      },
      {
        question: "Quel est le rôle du tabac ?",
        answer:
          "Le tabac réduit fortement le débit sanguin cutané et compromet la prise des lambeaux et la cicatrisation. L'arrêt avant l'opération et pendant la phase de guérison est impératif.",
      },
      {
        question: "Une reconstruction peut-elle être reprise ?",
        answer:
          "Oui, une reprise est possible pour corriger une cicatrice, un volume insuffisant, une asymétrie ou une complication. Le délai et l'importance de la reprise dépendent de la situation.",
      },
      {
        question: "Quels sont les signes d'alerte après l'opération ?",
        answer:
          "Une augmentation de la douleur, un changement de couleur ou de température du lambeau, un écoulement, de la fièvre ou un saignement imposent de contacter le cabinet sans délai.",
      },
    ],
    seo: {
      title: "Chirurgie reconstructrice à Monastir",
      description:
        "Chirurgie reconstructrice et maxillo-faciale : lambeaux, microchirurgie, reconstruction après lésion. Dr Mehdi Ben Aicha, Monastir.",
    },
  },
  {
    slug: "reprise-cicatrices",
    category: "chirurgie-reconstructrice",
    title: "Reprise et correction des cicatrices",
    excerpt:
      "La reprise de cicatrice améliore une cicatrice disgracieuse, hypertrophique, rétractile ou douloureuse.",
    image: "/images/reprise-cicatrices.webp",
    imageAlt:
      "Reprise de cicatrice : illustration de chirurgie reconstructrice",
    featured: false,
    practical: {
      duration: "30 minutes à 2 heures",
      anesthesia: "Anesthésie locale ou anesthésie générale",
      setting: "Bloc opératoire, ambulatoire",
      results:
        "Cicatrice plus fine, plus souple et mieux intégrée, visible entre 3 et 12 mois",
    },
    sections: [
      {
        id: "overview",
        title: "Présentation",
        paragraphs: [
          "La reprise de cicatrice est une intervention de chirurgie esthétique ou reconstructrice qui vise à corriger l'aspect, la souplesse ou la douleur d'une cicatrice. Elle concerne les cicatrices hypertrophiques, rétractiles, irrégulières, colorées ou adhérentes.",
          "Le résultat dépend de la nature de la cicatrice et du délai depuis sa création : une cicatrice récente est plus facile à corriger qu'une cicatrice ancienne et fibreuse.",
        ],
      },
      {
        id: "intervention",
        title: "En quoi consiste l'intervention",
        paragraphs: [
          "La cicatrice est analysée, puis la technique est adaptée : exérèse et resuturation simple pour une cicatrice inélégante, lambeau pour une perte de substance, greffe de peau pour une zone vaste, ou techniques de relèvement de tissu.",
        ],
        list: [
          "Analyse de la cicatrice et de ses tissus voisins",
          "Exérèse, resuturation ou lambeau selon le cas",
          "Reprise des berges et réalignement du trait",
          "Soins post-opératoires et prévention de l'hypertrophie",
        ],
      },
      {
        id: "indications",
        title: "Indications",
        list: [
          "Cicatrice hypertrophique ou chéloïde",
          "Cicatrice rétractile limitant la mobilité",
          "Cicatrice dyschromique ou irrégulière",
          "Cicatrice dououreuse, adhérente ou surélevée",
          "Cicatrice d'une ancienne intervention chirurgicale",
          "Cicatrice traumatique du visage",
        ],
      },
      {
        id: "consultation",
        title: "La consultation",
        paragraphs: [
          "L'examen évalue la maturité de la cicatrice, sa couleur, sa texture, sa tension et son degré d'adhérence aux plans profonds. Le chirurgien recherche une cause de cicatrisation anormale (infection, corps étranger, défaut d'irrigation).",
          "Il indique si une reprise est pertinente à ce stade, ou s'il faut attendre la maturation complète de la cicatrice — en général un an.",
        ],
      },
      {
        id: "preparation",
        title: "Préparation et suites",
        list: [
          "Arrêt de l'aspirine et des anticoagulants sur avis médical",
          "Arrêt du tabac pour une meilleure cicatrisation",
          "Soins de la zone et hygiène du site",
          "Information sur le protocole de prévention des cicatrices",
        ],
      },
      {
        id: "recovery",
        title: "Récupération",
        paragraphs: [
          "Les suites sont généralement simples : rougeur, œdème léger et sensibilité. Les fils sont retirés entre cinq et dix jours.",
          "Le résultat se construit sur plusieurs mois : les cicatrices remodelent leur collagène pendant un à deux ans.",
        ],
      },
      {
        id: "risks",
        title: "Risques et limites",
        paragraphs: [
          "Comme toute intervention, la reprise comporte les risques d'infection, d'hématome, d'ouverture de la cicatrice et de troubles de la cicatrisation. Une récidive de l'hypertrophie est possible.",
          "Le résultat ne permet pas toujours de supprimer totalement la cicatrice : l'objectif est de l'améliorer, de l'intégrer aux tissus environnants et de la rendre plus discrète.",
        ],
        list: [
          "Récidive possible d'une cicatrice hypertrophique",
          "Risque de nouveau retard de cicatrisation",
          "Résultat parfois partiel sur les cicatrices anciennes",
          "Nécessité d'une seconde intervention",
        ],
      },
    ],
    faqs: [
      {
        question: "Quand faut-il reprendre une cicatrice ?",
        answer:
          "En général après la maturation complète de la cicatrice, soit environ un an après le geste initial. Certaines exceptions existent : cicatrice douloureuse, infectée, ou compliquée.",
      },
      {
        question: "Une cicatrice chéloïde peut-elle être reprise ?",
        answer:
          "Une chéloïde a une forte tendance à récidiver. Elle nécessite un traitement médical associé (injections, pansements au silicone) et une prise en charge chirurgicale prudente.",
      },
      {
        question: "Les cicatrices rosées disparaissent-elles seules ?",
        answer:
          "Oui, elles s'atténuent généralement sur un à deux ans. Une reprise est indiquée si la cicatrice reste visible, de coloration, après ce délai, ou plus tôt en cas de gêne esthétique importante.",
      },
      {
        question: "La reprise est-elle douloureuse ?",
        answer:
          "L'intervention est indolore grâce à l'anesthésie. Les suites comportent une sensibilité et un gonflement modéré pendant quelques jours.",
      },
    ],
    seo: {
      title: "Reprise et correction des cicatrices en Tunisie",
      description:
        "Reprise de cicatrices : correction des cicatrices hypertrophiques, rétractiles ou disgracieuses. Dr Mehdi Ben Aicha, Monastir.",
    },
  },
];

export default procedures;
