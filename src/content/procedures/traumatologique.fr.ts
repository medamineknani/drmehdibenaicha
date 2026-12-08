import type { Procedure } from "./types";

export const procedures: Procedure[] = [
  {
    slug: "chirurgie-fractures",
    category: "chirurgie-traumatologique",
    title: "Chirurgie des fractures",
    excerpt:
      "La chirurgie des fractures du visage, des mâchoires et de l'orbite restaure l'alignement osseux et la fonction.",
    image: "/images/chirurgie-fractures.webp",
    imageAlt:
      "Environnement de chirurgie maxillo-faciale à Monastir",
    featured: true,
    practical: {
      duration: "1 à 4 heures",
      anesthesia: "Anesthésie générale",
      setting: "Bloc opératoire, avec hospitalisation",
      results:
        "Consolidation osseuse et restitution fonctionnelle sur 6 à 12 semaines",
    },
    sections: [
      {
        id: "overview",
        title: "Présentation",
        paragraphs: [
          "La chirurgie des fractures maxillo-faciales prend en charge les fractures du visage, des mâchoires, de l'orbite et du front. Elles sont souvent associées à d'autres lésions traumatiques et imposent une prise en charge en équipe.",
          "L'objectif est double : restituer l'alignement osseux — condition de la fonction — et limiter les séquelles esthétiques. La décision d'opérer dépend du type de fracture, du déplacement, de l'atteinte fonctionnelle et de l'état général du patient.",
        ],
      },
      {
        id: "intervention",
        title: "En quoi consiste l'intervention",
        paragraphs: [
          "Les fractures sont réduites et stabilisées par des plaques et des vis, le plus souvent par voie intra-orale pour les mâchoires, ce qui évite les cicatrices externes. Les fractures de l'orbite sont abordées par voie transconjonctivale ou transcutanée.",
          "La priorité, en cas de traumatisme récent, est l'exploration à la recherche d'une lésion associée grave : hémorragie, atteinte du globe, lésion intracrânienne.",
        ],
        list: [
          "Réduction anatomique des fragments fracturés",
          "Stabilisation par plaques et vis",
          "Traitement associé des lésions des tissus mous",
          "Immobilisation et suivi de la consolidation",
        ],
      },
      {
        id: "indications",
        title: "Indications",
        list: [
          "Fracture de la mâchoire avec trouble de l'occlusion",
          "Fracture du plancher de l'orbite avec diplopie ou énophtalmie",
          "Fracture de l'os zygomatique avec déformation du visage",
          "Fracture du front ou de la paroi latérale du nez",
          "Fracture déplacée chez le patient à risque",
          "Fracture ouverte avec lésion des tissus mous",
        ],
      },
      {
        id: "consultation",
        title: "La consultation",
        paragraphs: [
          "Elle se fait en urgence ou en différé selon le contexte. L'examen recherche une mobilité anormale du visage, un crépitement, un trouble de l'occlusion, une diplopie et une atteinte des nerfs.",
          "Le bilan d'imagerie — scanner du massif facial — est indispensable à la planification. Les fractures des dents et de l'arcade alvéolaire sont également recherchées.",
        ],
      },
      {
        id: "preparation",
        title: "Préparation et suites",
        list: [
          "Bilan d'imagerie : scanner du massif facial",
          "Bilan anesthésique et pré-opératoire",
          "Traitement d'une urgence dentaire associée si nécessaire",
          "Information du patient sur l'immobilisation et l'alimentation",
        ],
      },
      {
        id: "recovery",
        title: "Récupération",
        paragraphs: [
          "Les suites comportent un gonflement important, des ecchymoses, des douleurs et une limitation de l'ouverture buccale pendant les premières semaines. Une alimentation mixée est nécessaire pendant trois à six semaines selon la consolidation.",
          "Les contrôles sont réalisés pour surveiller la consolidation et permettre le retrait de l'immobilisation. La reprise complète est progressive sur deux à trois mois.",
        ],
      },
      {
        id: "risks",
        title: "Risques et limites",
        paragraphs: [
          "Les risques sont l'infection, l'hématome, la nécrose osseuse, la consolidation anormale, la persistance de troubles de la sensibilité (nerf mentonnier, infra-orbitaire, temporal) et les séquelles esthétiques.",
          "Une fracture de l'orbite peut laisser des séquelles visuelles (diplopie résiduelle) ou des troubles du champ visuel. Une fracture du plancher peut être associée à une lésion du canal lacrymal.",
        ],
        list: [
          "Troubles durables de la sensibilité du menton et de la pommette",
          "Infection du site opératoire ou du matériel d'ostéosynthèse",
          "Cicatrices visibles en cas d'abord cutané de l'arcade",
          "Diplopie ou énophtalmie résiduelles après fracture de l'orbite",
        ],
      },
    ],
    faqs: [
      {
        question: "Toute fracture du visage doit-elle être opérée ?",
        answer:
          "Non. Les fractures non déplacées, sans trouble fonctionnel ni déformation, sont surveillées. L'indication d'ostéosynthèse repose sur le déplacement, l'atteinte de la fonction et le terrain.",
      },
      {
        question: "Quel est le délai pour opérer ?",
        answer:
          "L'urgence est habituelle en cas de fracture de la mâchoire avec trouble de l'occlusion. En cas de gonflement important, l intervention peut être reportée de quelques jours pour des raisons de sécurité anesthésique.",
      },
      {
        question: "Les plaques et vis doivent-elles être retirées ?",
        answer:
          "Elles sont généralement laissées en place : leur retrait n'est pas nécessaire et exposerait à une nouvelle fracture. Il est en revanche possible de les retirer pour des raisons d'infection ou d'irritation.",
      },
      {
        question: "Combien de temps dure l'immobilisation ?",
        answer:
          "Elle varie de trois à six semaines selon la localisation et la solidité de la consolidation. Un contrôle clinique et radiographique permet de décider du retrait.",
      },
    ],
    seo: {
      title: "Chirurgie des fractures du visage à Monastir",
      description:
        "Chirurgie des fractures maxillo-faciales : mâchoires, orbite, zygoma, indication et récupération. Dr Mehdi Ben Aicha, Monastir.",
    },
  },
  {
    slug: "chirurgie-tumorale-maxillo-faciale",
    category: "chirurgie-traumatologique",
    title: "Chirurgie tumorale maxillo-faciale",
    excerpt:
      "La chirurgie tumorale maxillo-faciale retire les tumeurs du visage, des mâchoires et des tissus mous, puis reconstruit.",
    image: "/images/chirurgie-tumorale-maxillo-faciale.webp",
    imageAlt:
      "Illustration de chirurgie tumorale et reconstructrice maxillo-faciale",
    featured: false,
    practical: {
      duration: "2 à 8 heures",
      anesthesia: "Anesthésie générale",
      setting: "Bloc opératoire, avec hospitalisation",
      results:
        "Tumeur retirée et reconstruction du site, avec surveillance prolongée",
    },
    sections: [
      {
        id: "overview",
        title: "Présentation",
        paragraphs: [
          "La chirurgie tumorale maxillo-faciale prend en charge les tumeurs des tissus mous du visage, des mâchoires, des sinus et des glandes salivaires. Elle associe la compréhension de la tumeur à la reconstruction du site opéré.",
          "La prise en charge est pluridisciplinaire : chirurgie maxillo-faciale, chirurgie générale, oncologie, radiothérapie, radiologie et anatomie pathologique. Le protocole thérapeutique est discuté en réunion de concertation pluridisciplinaire.",
        ],
      },
      {
        id: "intervention",
        title: "En quoi consiste l'intervention",
        paragraphs: [
          "La tumeur est exérèse avec des marges adaptées à son type et à son stade. La reconstruction — lambeau local, régional ou libre — est planifiée avant l'exérèse, afin de disposer d'une couverture vasculaire valide.",
          "Les traitements complémentaires (radiothérapie, chimiothérapie) sont décidés selon l'analyse anatomopathologique et le staging.",
        ],
        list: [
          "Exérèse de la tumeur avec marges de sécurité",
          "Reconstruction immédiate ou différée du site opéré",
          "Curage ganglionnaire si indiqué",
          "Protocole complémentaire selon l'histologie",
        ],
      },
      {
        id: "indications",
        title: "Indications",
        list: [
          "Tumeurs des tissus mous du visage et du cou",
          "Tumeurs des mâchoires : ostéosarcomes, chondrosarcomes, kystes tumoraux",
          "Tumeurs des glandes salivaires parotidiennes",
          "Tumeurs des sinuses maxillaires",
          "Carcinomes épidermoïdes de la cavité buccale",
          "Métastases cutanées ou ganglionnaires à la tête et au cou",
        ],
      },
      {
        id: "consultation",
        title: "La consultation",
        paragraphs: [
          "L'examen clinique, l'imagerie (scanner, IRM) et la biopsie permettent de caractériser la tumeur et son extension. Le staging est établi avant de décider de la stratégie thérapeutique.",
          "Le chirurgien explique la séquence des traitements, les conséquences fonctionnelles et esthétiques, et la nécessité d'un suivi prolongé.",
        ],
      },
      {
        id: "preparation",
        title: "Préparation et suites",
        list: [
          "Bilan d'extension et réunion de concertation pluridisciplinaire",
          "Bilan d'anesthésie et pré-opératoire complet",
          "Arrêt strict du tabac : il conditionne la prise des lambeaux",
          "Planification de la reconstruction avant l'exérèse",
        ],
      },
      {
        id: "recovery",
        title: "Récupération",
        paragraphs: [
          "Les suites sont lourdes : œdème, ecchymoses, douleurs, soins quotidiens, éventuelle alimentation entérale ou mixée. La surveillance du lambeau est rapprochée.",
          "La convalescence s'étale sur plusieurs semaines, et la reconstruction se bonifie sur plusieurs mois.",
        ],
      },
      {
        id: "risks",
        title: "Risques et limites",
        paragraphs: [
          "Les risques sont la nécrose du lambeau, l'infection, l'hémorragie, la fistule, la lyse de la fixation et les complications de la reconstruction. Le risque de récidive tumorale et de métastases impose un suivi régulier.",
          "Le traitement complémentaire (radiothérapie) peut majorer les risques de nécrose et retarder la cicatrisation.",
        ],
        list: [
          "Échec de la reconstruction par nécrose du lambeau",
          "Fistules et infections post-opératoires",
          "Retard de cicatrisation lié aux traitements complémentaires",
          "Récidive locale ou métastatique imposant un suivi prolongé",
        ],
      },
    ],
    faqs: [
      {
        question: "La tumeur est-elle operable ?",
        answer:
          "L'operabilité est décidée en réunion de concertation pluridisciplinaire, après bilan d'extension. Elle dépend de la localisation, de l'agressivité et de l'état général du patient.",
      },
      {
        question: "La reconstruction est-elle immédiate ?",
        answer:
          "Dans de nombreux cas, elle est réalisée dans le même temps opératoire. La décision dépend de l'état des tissus et de la possibilité de disposer d'un lambeau bien vascularisé.",
      },
      {
        question: "Quels traitements complètent la chirurgie ?",
        answer:
          "Ils dépendent de l'analyse anatomopathologique : radiothérapie, chimiothérapie ou traitements ciblés peuvent être indiqués. Ils sont discutés en réunion de concertation pluridisciplinaire.",
      },
      {
        question: "Le suivi est-il long ?",
        answer:
          "Oui, un suivi régulier sur plusieurs années est nécessaire : examen clinique, imagerie et surveillance des récidives locales et à distance.",
      },
    ],
    seo: {
      title: "Chirurgie tumorale maxillo-faciale à Monastir",
      description:
        "Chirurgie tumorale maxillo-faciale : tumeurs des mâchoires et des tissus mous, reconstruction et suivi. Dr Mehdi Ben Aicha, Monastir.",
    },
  },
];

export default procedures;
