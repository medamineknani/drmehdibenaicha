import type { Procedure } from "./types";

export const procedures: Procedure[] = [
  {
    slug: "osteotomie-le-fort-i",
    category: "chirurgie-orthognatique",
    title: "Ostéotomie Le Fort I",
    excerpt:
      "L'ostéotomie Le Fort I repositionne la mâchoire supérieure pour corriger un défaut d'occlusion et harmoniser le profil.",
    image: "/images/osteotomie-le-fort-i.webp",
    imageAlt:
      "Illustration d'anatomie maxillo-faciale pour la chirurgie orthognatique",
    featured: true,
    practical: {
      duration: "2 à 3 heures",
      anesthesia: "Anesthésie générale",
      setting: "Bloc opératoire, avec hospitalisation courte",
      results:
        "Occlusion corrigée et profil harmonisé, visible après la phase de fixation",
    },
    sections: [
      {
        id: "overview",
        title: "Présentation",
        paragraphs: [
          "L'ostéotomie Le Fort I est l'intervention de référence pour repositionner la mâchoire supérieure. Elle est indiquée lorsque la maxillaire est en retrait, en excès ou asymétrique, entraînant un trouble de l'occlusion et/ou une altération du profil.",
          "Elle s'inscrit presque toujours dans une prise en charge orthodontique : les dents sont préparées par un traitement de décompensation avant l'opération, puis un verrouillage intermaxillaire est posé après l'ostéotomie.",
        ],
      },
      {
        id: "intervention",
        title: "En quoi consiste l'intervention",
        paragraphs: [
          "Une incision intra-orale permet de dégager la muqueuse et d'atteindre les faces latérales du maxillaire. L'ostéotomie est réalisée à la hauteur de la ligne de Le Fort I, puis le fragment supérieur est repositionné et fixé par des plaques et vis.",
          "Le repositionnement modifie la relation entre les deux mâchoires et donc l'occlusion, ce qui a des conséquences sur le nez, les lèvres et le menton.",
        ],
        list: [
          "Approche intra-orale : pas de cicatrice externe",
          "Ostéotomie horizontale de la mâchoire supérieure",
          "Repositionnement du fragment et fixation par plaques et vis",
          "Verrouillage intermaxillaire et début du traitement orthodontique",
        ],
      },
      {
        id: "indications",
        title: "Indications",
        list: [
          "Maxillaire en retrait (micrognathie maxillaire) avec profil concave",
          "Maxillaire en excès (prognathie maxillaire)",
          "Troubles de l'occlusion sévères non corrigeables orthodontiquement",
          "Asymétrie de la mâchoire supérieure",
          "Obstruction nasale liée à la position du maxillaire",
          "Insuffisance respiratoire du sommeil avec composante maxillo-faciale",
        ],
      },
      {
        id: "consultation",
        title: "La consultation",
        paragraphs: [
          "La consultation est orthodontique et chirurgicale. L'analyse céphalométrique, l'examen occlusal, l'évaluation de la fonction respiratoire et la simulation du résultat facial conditionnent l'indication.",
          "Le chirurgien discute avec l'orthodontiste le plan thérapeutique, la séquence des soins et le résultat attendu.",
        ],
      },
      {
        id: "preparation",
        title: "Préparation et suites",
        list: [
          "Bilan orthodontique et céphalométrique complet",
          "Bilan pré-opératoire et consultation d'anesthésie",
          "Décompensation orthodontique préalable",
          "Programmation de la chirurgie avec l'orthodontiste",
        ],
      },
      {
        id: "recovery",
        title: "Récupération",
        paragraphs: [
          "Les suites comportent un gonflement important du visage, maximal les premiers jours puis résorbé en deux à trois semaines, des ecchymoses et une gêne pour manger et parler.",
          "Le verrouillage intermaxillaire est généralement posé pour une à deux semaines. La reprise du travail est possible après deux à trois semaines, l'activité physique après un mois.",
        ],
      },
      {
        id: "risks",
        title: "Risques et limites",
        paragraphs: [
          "Les risques comprennent l'hémorragie, l'infection, la nécrose osseuse, le déplacement secondaire du fragment, les troubles de la sensibilité des nerfs maxillaires (nasal, infra-orbitaire) et les infections sinusiennes post-opératoires.",
          "Le positionnement final dépend d'un bon plan orthodontique : une erreur de quelques millimètres se voit sur le profil.",
        ],
        list: [
          "Troubles de la sensibilité des lèvres supérieures et du nez",
          "Infection des sinus maxillaires",
          "Déplacement secondaire en l'absence de fixation stable",
          "Résultat facial dépendant de la planification exacte",
        ],
      },
    ],
    faqs: [
      {
        question: "Y a-t-il des cicatrices visibles ?",
        answer:
          "Non : l'abord est entièrement intra-oral. Les cicatrices restent dans la bouche et sont invisibles une fois la cicatrisation achevée.",
      },
      {
        question: "Faut-il être orthodontiste avant l'opération ?",
        answer:
          "Dans la grande majorité des cas, oui. Un traitement orthodontique préparé l'occlusion avant l'opération et se poursuit après, pour fixer et stabiliser le résultat.",
      },
      {
        question: "Combien de temps dure le traitement complet ?",
        answer:
          "Le traitement orthodontique global dure en général un à deux ans, dont la période autour de la chirurgie — décompensation puis finition — représente plusieurs mois.",
      },
      {
        question: "La respiration s'améliore-t-elle ?",
        answer:
          "Le repositionnement de la mâchoire supérieure peut élargir le passage nasal et améliorer la respiration. Ce bénéfice est particulièrement net dans certaines indications, comme l'insuffisance respiratoire du sommeil.",
      },
    ],
    seo: {
      title: "Ostéotomie Le Fort I en Tunisie",
      description:
        "Ostéotomie Le Fort I : correction de la mâchoire supérieure, indications, récupération et risques. Dr Mehdi Ben Aicha, Monastir.",
    },
  },
  {
    slug: "osteotomie-bimaxillaire",
    category: "chirurgie-orthognatique",
    title: "Ostéotomie bi-maxillaire",
    excerpt:
      "L'ostéotomie bi-maxillaire repositionne les deux mâchoires en une seule intervention, pour corriger l'occlusion et le profil.",
    image: "/images/osteotomie-bimaxillaire.webp",
    imageAlt:
      "Illustration d'anatomie maxillo-faciale pour la chirurgie orthognatique",
    featured: true,
    practical: {
      duration: "3 à 4 heures",
      anesthesia: "Anesthésie générale",
      setting: "Bloc opératoire, avec hospitalisation courte",
      results:
        "Occlusion et profil corrigés simultanément, visibles après la résolution du gonflement",
    },
    sections: [
      {
        id: "overview",
        title: "Présentation",
        paragraphs: [
          "L'ostéotomie bi-maxillaire combine une ostéotomie de la mâchoire supérieure (Le Fort I) et une ostéotomie de la mâchoire inférieure (technique de Bichat). Elle est indiquée lorsque les deux mâchoires sont impliquées dans la disharmonie.",
          "C'est l'intervention la plus complète de la chirurgie orthognatique : elle permet de corriger l'occlusion, le profil, la fonction masticatoire et souvent la respiration en un seul temps opératoire.",
        ],
      },
      {
        id: "intervention",
        title: "En quoi consiste l'intervention",
        paragraphs: [
          "Les deux ostéotomies sont réalisées par voie intra-orale. Les fragments sont repositionnés simultanément pour obtenir l'occlusion voulue, puis fixés par plaques et vis. L'orthodontiste réalise le verrouillage intermaxillaire.",
          "La simulation préalable du résultat — sur les clichés ou grâce à la chirurgie virtuelle — est un outil de sécurité et de précision.",
        ],
        list: [
          "Ostéotomie de la mâchoire supérieure et de la mâchoire inférieure",
          "Repositionnement simultané selon la simulation pré-opératoire",
          "Fixation par plaques et vis",
          "Verrouillage et poursuite du traitement orthodontique",
        ],
      },
      {
        id: "indications",
        title: "Indications",
        list: [
          "Malocclusion de classe II ou III avec implication des deux mâchoires",
          "Asymétrie faciale prononcée",
          "Dysmorphie maxillo-faciale globale",
          "Troubles masticatoires et occlusaux sévères",
          "Syndrome d'apnée obstructive du sommeil avec composante squelettique",
          "Insuffisance respiratoire nasale associée",
        ],
      },
      {
        id: "consultation",
        title: "La consultation",
        paragraphs: [
          "La consultation associe l'orthodontiste et le chirurgien. L'analyse céphalométrique, l'examen clinique occlusal, l'évaluation de la fonction respiratoire et la simulation du résultat guident la planification.",
          "Le protocole, la séquence orthodontique et les risques sont présentés de manière détaillée avant toute décision.",
        ],
      },
      {
        id: "preparation",
        title: "Préparation et suites",
        list: [
          "Bilan orthodontique, céphalométrique et photographique",
          "Décompensation orthodontique sur une durée de 6 à 18 mois",
          "Bilan pré-opératoire et consultation d'anesthésie",
          "Simulation chirurgicale numérique avant l'intervention",
        ],
      },
      {
        id: "recovery",
        title: "Récupération",
        paragraphs: [
          "La récupération est comparable à celle d'une ostéotomie simple, avec un gonflement facial important les premiers jours, des ecchymoses, des douleurs et une alimentation mixée pendant la première semaine.",
          "Le verrouillage intermaxillaire dure généralement une à deux semaines. La reprise du travail s'effectue après deux à trois semaines.",
        ],
      },
      {
        id: "risks",
        title: "Risques et limites",
        paragraphs: [
          "Les risques sont ceux des deux ostéotomies : hémorragie, infection, nécrose osseuse, troubles de la sensibilité (labial, mentonnier, infra-orbitaire), infections sinusiennes et déplacements secondaires.",
          "La précision du repositionnement est déterminante : une erreur de quelques millimètres modifie significativement le profil et l'occlusion.",
        ],
        list: [
          "Engourdissement durable des lèvres et du menton",
          "Difficultés de mastication pendant la phase de fixation",
          "Trouble de la sensibilité gingivale",
          "Nécessité d'une phase orthodontique prolongée après l'opération",
        ],
      },
    ],
    faqs: [
      {
        question: "Pourquoi les deux mâchoires sont-elles traitées ensemble ?",
        answer:
          "Traiter les deux mâchoires permet d'obtenir un résultat harmonieux : corriger une seule mâchoire dans un visage déséquilibré conduit souvent à une occlusion et un profil peu naturels.",
      },
      {
        question: "L'intervention est-elle longue et difficile ?",
        answer:
          "Elle dure entre trois et quatre heures. Les suites sont plus lourdes qu'une ostéotomie unique : le gonflement est plus marqué et la période de récupération un peu plus longue.",
      },
      {
        question: "Y a-t-il un risque pour la sensibilité du menton ?",
        answer:
          "L'ostéotomie de la mâchoire inférieure peut affecter le nerf mentonnier, responsable de la sensibilité de la lèvre inférieure et du menton. L'engourdissement est fréquent et s'atténue généralement avec le temps, mais il peut persister.",
      },
      {
        question: "Le traitement orthodontique est-il obligatoire ?",
        answer:
          "Oui. Sans préparation orthodontique préalable et poursuite du traitement après l'opération, le résultat occlusal et la stabilité ne peuvent être garantis.",
      },
    ],
    seo: {
      title: "Ostéotomie bi-maxillaire en Tunisie",
      description:
        "Ostéotomie bi-maxillaire : correction simultanée des deux mâchoires, indications, récupération et risques. Dr Mehdi Ben Aicha, Monastir.",
    },
  },
  {
    slug: "genioplastie",
    category: "chirurgie-orthognatique",
    title: "Génioplastie",
    excerpt:
      "La génioplastie repositionne le menton, qu'il soit en retrait, en excès ou asymétrique, pour affiner le profil.",
    image: "/images/genioplastie.webp",
    imageAlt:
      "Illustration anatomique du menton pour la génioplastie",
    featured: false,
    practical: {
      duration: "1 à 2 heures",
      anesthesia: "Anesthésie générale ou anesthésie locale avec sédation",
      setting: "Bloc opératoire, ambulatoire ou hospitalisation courte",
      results:
        "Profil du menton corrigé, visible après la résolution du gonflement",
    },
    sections: [
      {
        id: "overview",
        title: "Présentation",
        paragraphs: [
          "La génioplastie est une ostéotomie du menton qui permet de le repositionner dans les trois dimensions : en avant, en arrière, vers le haut ou sur le côté. Elle peut également être associée à une réduction de la hauteur du menton ou à une correction de l'asymétrie.",
          "Isolée, elle ne corrige pas une malocclusion. Combinée à une ostéotomie des mâchoires, elle contribue à l'harmonie du profil — c'est pourquoi elle est fréquemment associée à une chirurgie bi-maxillaire.",
        ],
      },
      {
        id: "intervention",
        title: "En quoi consiste l'intervention",
        paragraphs: [
          "Par voie intra-orale, une ostéotomie est réalisée à travers le menton. Le fragment osseux est repositionné puis fixé par une plaque ou par des vis, en conservant l'insertion des muscles et du tissu mou.",
          "Le geste est souvent associé à une liposuccion du menton et du cou pour obtenir un résultat plus harmonieux.",
        ],
        list: [
          "Approche intra-orale : aucune cicatrice externe",
          "Ostéotomie du menton",
          "Repositionnement tridimensionnel et fixation",
          "Liposuccion cervicale associée si nécessaire",
        ],
      },
      {
        id: "indications",
        title: "Indications",
        list: [
          "Menton en retrait (rétrogénie) responsable d'un profil déséquilibré",
          "Menton en excès ou menton pointu",
          "Asymétrie du menton",
          "Menton surdimensionné en largeur",
          "Complément d'une ostéotomie des mâchoires",
          "Deuxième menton dans le profil après rhinoplastie",
        ],
      },
      {
        id: "consultation",
        title: "La consultation",
        paragraphs: [
          "L'analyse du profil — au repos et de profil — et de l'occlusion détermine l'indication. Il faut vérifier que la correction du menton ne dégrade pas l'équilibre labial et la relation avec les incisives.",
          "Le chirurgien simule le résultat et discute de l'opportunité d'une correction isolée ou associée.",
        ],
      },
      {
        id: "preparation",
        title: "Préparation et suites",
        list: [
          "Bilan orthodontique si une chirurgie des mâchoires est associée",
          "Bilan pré-opératoire et consultation d'anesthésie",
          "Arrêt de l'aspirine et des anticoagulants sur avis médical",
          "Planification de la liposuccion cervicale associée",
        ],
      },
      {
        id: "recovery",
        title: "Récupération",
        paragraphs: [
          "Les suites comportent un gonflement du menton et du cou, des ecchymoses et une gêne à la mastication pendant quelques jours. Les fils sont résorbables ou retirés vers dix jours.",
          "Le résultat est visible après la résolution du gonflement, en deux à quatre semaines, et se stabilise ensuite.",
        ],
      },
      {
        id: "risks",
        title: "Risques et limites",
        paragraphs: [
          "Les risques comprennent l'hématome, l'infection, la nécrose osseuse, le trouble de la sensibilité du menton et de la lèvre inférieure (nerf mentonnier), la gêne à l'ouverture buccale et, rarement, la consolidation anormale.",
        ],
        list: [
          "Engourdissement du menton et de la lèvre inférieure",
          "Hématome du menton, parfois important",
          "Difficultés à l'ouverture buccale et à la mastication",
          "Résultat imprécis si la simulation a été insuffisante",
        ],
      },
    ],
    faqs: [
      {
        question: "La génioplastie change-t-elle l'occlusion ?",
        answer:
          "Pas directement : elle ne déplace pas les dents. Elle modifie la position de l'os du menton sous les incisives. Si elle modifie trop la hauteur du menton, une autogreffe osseuse peut être nécessaire pour conserver l'occlusion.",
      },
      {
        question: "Peut-on la faire seule ?",
        answer:
          "Oui, lorsque l'occlusion est correcte et que le menton est le seul élément en cause. Lorsque les mâchoires sont également impliquées, elle est associée à une ostéotomie des mâchoires.",
      },
      {
        question: "L'engourdissement du menton est-il définitif ?",
        answer:
          "Un engourdissement est fréquent après l'ostéotomie. Il s'améliore généralement sur plusieurs mois, mais une partie du déficit sensitif peut persister durablement.",
      },
      {
        question: "Y a-t-il des cicatrices ?",
        answer:
          "L'approche est intra-orale : la cicatrice se situe à l'intérieur de la lèvre inférieure et n'est pas visible.",
      },
    ],
    seo: {
      title: "Génioplastie à Monastir",
      description:
        "Génioplastie : correction du menton en retrait ou en excès, technique, récupération et risques. Dr Mehdi Ben Aicha, Monastir.",
    },
  },
];

export default procedures;
