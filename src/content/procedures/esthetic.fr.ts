import type { Procedure } from "./types";

export const procedures: Procedure[] = [
  {
    slug: "lifting-facial",
    category: "chirurgie-esthetique",
    title: "Lifting facial",
    excerpt:
      "Le lifting facial corrige le relâchement cutané du visage et de l'ovale en repositionnant les tissus selon un plan anatomique précis.",
    image: "/images/lifting-facial.webp",
    imageAlt:
      "Étude de l'harmonie du visage en chirurgie esthétique",
    featured: true,
    practical: {
      duration: "2 à 3 heures",
      anesthesia: "Anesthésie générale, le plus souvent",
      setting: "Bloc opératoire, avec ou sans hospitalisation courte",
      results:
        "Aspect tonifié et ovale redessiné, visible à partir du 1er mois et stabilisé entre 6 et 12 mois",
    },
    sections: [
      {
        id: "overview",
        title: "Présentation",
        paragraphs: [
          "Avec l'âge, la peau du visage perd en élasticité, les tissus glissent et l'ovale se modifie. Le lifting facial (ou lifting cervico-facial étendu) est une intervention de rajeunissement qui vise à corriger ce relâchement en repositionnant les tissus profonds et en retendant la peau, sans jamais effacer les traits du visage.",
          "La intervention se conçoit comme une chirurgie de repositionnement : chaque geste est planifié en fonction de l'anatomie, afin d'obtenir un résultat naturel, harmonieux et durable, et non un visage transformé.",
        ],
      },
      {
        id: "intervention",
        title: "En quoi consiste l'intervention",
        paragraphs: [
          "Sous anesthésie générale, une incision est réalisée dans la zone de la tempe ou devant l'oreille, puis suit le contour de l'oreille et de la ligne de la mâchoire. Les tissus profonds (muscles, tissu sous-cutané) sont repositionnés et suturés, puis l'excédent de peau est retiré.",
          "Le geste peut être associé à une liposuccion cervicale, à un lifting des sourcils ou à une blepharoplastie, selon l'examen clinique.",
        ],
        list: [
          "Repositionnement des tissus profonds du visage",
          "Résection du surplus de peau, essentiellement en région parotidienne et cervicale",
          "Soin et suture des plans profonds pour la durée du résultat",
          "Association possible avec d'autres gestes de rajeunissement",
        ],
      },
      {
        id: "indications",
        title: "Indications",
        list: [
          "Relâchement cutané du tiers inférieur du visage et de l'ovale",
          "Appearance de « lourd » du cou et des bajoues",
          "Perte de la définition de la ligne de mâchoire",
          "Marques de relâchement liées au vieillissement ou à une perte de poids marquée",
          "Traitement d'un relâchement résiduel après une chirurgie antérieure",
        ],
      },
      {
        id: "consultation",
        title: "La consultation",
        paragraphs: [
          "La consultation repose sur un examen clinique complet du visage, de la peau, des muscles et de la structure osseuse, sur une analyse morphologique et sur une discussion du résultat attendu.",
          "Les alternatives — liftings plus légers, médecine esthétique, techniques endoscopiques selon le cas — sont présentés, ainsi que les risques et les limites de chaque option. La décision finale n'est prise qu'après ce bilan, et jamais dans l'urgence.",
        ],
      },
      {
        id: "preparation",
        title: "Préparation et suites",
        paragraphs: [
          "Avant l'opération, il est généralement demandé d'arrêter le tabac et l'aspirine, de traiter toute infection dentaire et de vérifier l'absence de contre-indications.",
        ],
        list: [
          "Bilan pré-opératoire et consultation d'anesthésie",
          "Arrêt du tabac recommandé plusieurs semaines avant l'intervention",
          "Arrêt de certains traitements (aspirine, anticoagulants) sur avis médical",
          "Soins du visage spécifiques et produits de protection solaire à utiliser",
        ],
      },
      {
        id: "recovery",
        title: "Récupération",
        paragraphs: [
          "Les suites d'un lifting facial comportent un œdème et des ecchymoses, principalement les premiers jours. Un drainage lymphatique peut être prescrit pour accélérer la résorption des ecchymoses. Les fils sont retirés entre sept et dix jours, ou sont résorbables.",
          "La reprise des activités sociales est possible au bout de dix à quinze jours, tandis que le résultat final continue d'évoluer pendant plusieurs mois.",
        ],
      },
      {
        id: "risks",
        title: "Risques et limites",
        paragraphs: [
          "Comme toute intervention chirurgicale, le lifting facial comporte des risques : saignement, hématome, infection, troubles de la cicatrisation, douleurs, sensibilité anormale de la zone cicatricielle, rarement une atteinte du nerf facial.",
        ],
        list: [
          "Cicatrices visibles au niveau de la tempe, devant l'oreille et sous le menton",
          "Asymétrie ou tensions localisées : un ajustement peut être nécessaire",
          "Retard de cicatrisation, plus fréquent chez les fumeurs et les diabétiques",
          "Résultats définitifs appréciables entre 6 et 12 mois",
        ],
      },
    ],
    faqs: [
      {
        question: "Le lifting facial est-il douloureux ?",
        answer:
          "L'opération elle-même est réalisée sous anesthésie générale, sans douleur perçue. Les suites sont généralement modérées avec des tensions, un œdème et des ecchymoses pendant les premiers jours, calmés par un traitement antalgique classique.",
      },
      {
        question: "À partir de quand voit-on le résultat ?",
        answer:
          "Le résultat est nettement visible dès le premier mois. Le résultat se précise entre le troisième et le sixième mois et se stabilise généralement au bout de six à douze mois, le temps que les tissus atteignent leur équilibre définitif.",
      },
      {
        question: "Une intervention de rajeunissement non chirurgicale suffit-elle ?",
        answer:
          "Pour un relâchement modéré, la médecine esthétique (toxine botulique, fillers, remodelage par le lipofilling) peut être suffisante. Pour un relâchement cutané avancé, la chirurgie seule permet un résultat durable : les deux approches sont souvent complémentaires.",
      },
      {
        question: "Le lifting facial est-il définitif ?",
        answer:
          "Non, aucun lifting n'arrête le vieillissement. Il corrige la position des tissus à un moment donné, pour une dizaine d'années en moyenne. Un traitement d'entretien — médecine esthétique, soins de la peau, protection solaire — aide à prolonger le résultat.",
      },
    ],
    seo: {
      title: "Lifting facial à Monastir",
      description:
        "Lifting facial à Monastir : principes, indications, consultation, préparation, récupération et risques. Dr Mehdi Ben Aicha, chirurgien esthétique.",
    },
  },
  {
    slug: "lifting-cervico-facial",
    category: "chirurgie-esthetique",
    title: "Lifting cervico-facial",
    excerpt:
      "Le lifting cervico-facial cible le cou et la ligne de la mâchoire : il traite l'angle cervical, les plis et le relâchement sous-jacent.",
    image: "/images/lifting-cervico-facial.webp",
    imageAlt: "Salle de consultation d'un cabinet de chirurgie esthétique",
    featured: false,
    practical: {
      duration: "1 h 30 à 2 h 30",
      anesthesia: "Anesthésie locale avec sédation, ou anesthésie générale",
      setting: "Bloc opératoire, ambulatoire ou hospitalisation courte",
      results:
        "Angle cervical redessiné et peau du cou retendue, nets entre 1 et 3 mois",
    },
    sections: [
      {
        id: "overview",
        title: "Présentation",
        paragraphs: [
          "Le lifting cervico-facial est une intervention de rajeunissement qui s'adresse spécifiquement au cou et à l'ovale inférieur du visage. Il est indiqué lorsque le relâchement cutané du cou — les plis horizontaux, l'angle cervical « cassé », les bajoues — est le motif principal de la demande ou qu'il prédomine sur le reste du visage.",
          "Isolé ou associé à un lifting facial, il obéit aux mêmes principes : repositionnement des tissus, respect de l'anatomie et recherche d'un résultat naturel.",
        ],
      },
      {
        id: "intervention",
        title: "En quoi consiste l'intervention",
        paragraphs: [
          "Après une incision généralement discrète devant et autour de l'oreille, la peau du cou est décollée des tissus profonds, la couche sous-cutanée et les muscles du cou sont repositionnés, puis la peau est retendue et suturée.",
          "Une liposuccion cervicale est presque toujours associée afin de traiter l'excès de graisse et d'affiner la silhouette.",
        ],
        list: [
          "Décollement et repositionnement de la peau du cou",
          "Liposuccion cervicale complémentaire",
          "Traitement des bandes platysmales lorsque cela est indiqué",
          "Suture fine et repositionnement du cheveu",
        ],
      },
      {
        id: "indications",
        title: "Indications",
        list: [
          "Relâchement cutané du cou avec plis horizontaux marqués",
          "Angle cervical effacé, aspect de « cou de dinde »",
          "Bajoues et excès de tissu sous-jacent de la mâchoire",
          "Adiposité localisée de la région sous-mentonnière, résistante aux régimes",
          "Souhait de régulariser la silhouette cervico-faciale",
        ],
      },
      {
        id: "consultation",
        title: "La consultation",
        paragraphs: [
          "L'examen du cou, de l'angle cervical et de la qualité de la peau est déterminant. Il permet de distinguer un excès de graisse, un relâchement cutané, une hypertrophie musculaire ou une combinaison de ces facteurs — chaque cause appelant une réponse différente.",
          "Le chirurgien explique ensuite le geste, la récupération attendue et les limites, et indique si un lifting cervico-facial isolé est suffisant ou si un geste plus complet est préférable.",
        ],
      },
      {
        id: "preparation",
        title: "Préparation et suites",
        list: [
          "Examen clinique et bilan pré-opératoire",
          "Arrêt du tabac et de l'aspirine sur avis médical",
          "Photos et mesures de référence avant intervention",
          "Soins du cou et préparation cutanée si prescrite",
        ],
      },
      {
        id: "recovery",
        title: "Récupération",
        paragraphs: [
          "Les suites comportent un œdème du cou souvent important les premiers jours, des ecchymoses et une sensation de tension. Les fils sont retirés vers le huitième ou le dixième jour.",
          "Le port d'un collier compressif peut être recommandé pendant les premières semaines. La reprise du travail est souvent possible en une à deux semaines.",
        ],
      },
      {
        id: "risks",
        title: "Risques et limites",
        paragraphs: [
          "Les principaux risques sont l'hématome, la lymphorrhée, un retard de cicatrisation, une sensibilité anormale du cou, une asymétrie et, rarement, une atteinte des nerfs sensitifs du cou (rameau cervical superficiel du plexus cervical).",
        ],
        list: [
          "Cicatrices discrètes devant et derrière l'oreille",
          "Nécrose cutanée exceptionnelle, favorisée par le tabac et le diabète",
          "Sensibilité du cou parfois prolongée plusieurs mois",
          "Récupération plus lente que pour un lifting facial isolé",
        ],
      },
    ],
    faqs: [
      {
        question: "Faut-il associer un lifting facial au lifting cervico-facial ?",
        answer:
          "Cela dépend de l'extension du relâchement. Si la peau du cou est seule concernée, un lifting cervico-facial isolé est suffisant et moins lourd. Lorsque l'ensemble de l'ovale est affecté, l'association est généralement préférable pour des raisons de cohérence du résultat.",
      },
      {
        question: "Le lifting cervico-facial fait-il mal ?",
        answer:
          "Comme toute chirurgie, il est réalisé sous anesthésie. Les suites comportent un gonflement et des tensions cervicales pendant les premiers jours, traités par antalgiques et le port d'un collier compressif.",
      },
      {
        question: "Peut-on traiter les plis du cou par la médecine esthétique ?",
        answer:
          "Les plis du cou sont liés au relâchement cutané, que les injections ne corrigent pas de façon durable. La médecine esthétique peut en revanche atténuer les muscles (toxine botulique) et melhorar la qualité de la peau, en complément du geste chirurgical.",
      },
      {
        question: "Combien de temps dure le résultat ?",
        answer:
          "Le lifting cervico-facial corrige durablement la position des tissus, généralement sur une dizaine d'années. Le vieillissement, le tabac, le soleil et les variations de poids en accélèrent l'usure progressive.",
      },
    ],
    seo: {
      title: "Lifting cervico-facial à Monastir",
      description:
        "Lifting cervico-facial : traitement du relâchement du cou et de l'ovale, principes, indications, récupération et risques. Dr Mehdi Ben Aicha.",
    },
  },
  {
    slug: "rhinoplastie",
    category: "chirurgie-esthetique",
    title: "Rhinoplastie",
    excerpt:
      "La rhinoplastie corrige la forme du nez — bosse, déviation, pointe, angle nasolabial — pour rétablir l'harmonie du visage.",
    image: "/images/rhinoplastie.webp",
    imageAlt:
      "Illustration médicale de l'anatomie nasale pour la rhinoplastie",
    featured: true,
    practical: {
      duration: "1 h 30 à 3 heures",
      anesthesia: "Anesthésie locale avec sédation, ou anesthésie générale",
      setting: "Bloc opératoire, ambulatoire le plus souvent",
      results:
        "Nouvelle forme du nez stabilisée entre 6 et 12 mois",
    },
    sections: [
      {
        id: "overview",
        title: "Présentation",
        paragraphs: [
          "La rhinoplastie est l'une des interventions de chirurgie esthétique les plus demandées. Elle concerne la structure du nez — os, cartilages, peau — et peut être à la fois une chirurgie esthétique (harmonisation de la forme) et fonctionnelle (correction d'une gêne respiratoire).",
          "Le nez occupe une place centrale dans le visage : sa modification modifie la lecture d'ensemble des traits. La recherche porte donc sur l'équilibre entre le nez et le reste du visage, en tenant compte de l'ethnicité, du sexe, de l'âge et de la structure cutanée — un résultat harmonieux pour un visage donné plutôt qu'un nez type.",
        ],
      },
      {
        id: "intervention",
        title: "En quoi consiste l'intervention",
        paragraphs: [
          "L'approche endonasale (par l'intérieur des narines) ou externe (transcolumellaire, avec une cicatrice très discrète à la base du nez) est choisie selon l'anatomie et l'importance du geste. Les cartilages sont remodelés, la bosse osseuse est repositionnée, la pointe est redessinée et, si nécessaire, la cloison nasale est redressée.",
          "Une septorhinoplastie associe la correction esthétique à la correction de la déviation obstructive de la cloison.",
        ],
        list: [
          "Remodelage des cartilages de la pointe et des ailes du nez",
          "Correction de la bosse dorsale et de la déviation",
          "Redressement de la cloison nasale en cas de gêne respiratoire",
          "Traitement de la pointe dans le respect de la projection du visage",
        ],
      },
      {
        id: "indications",
        title: "Indications",
        list: [
          "Bosse dorsale, nez dévié ou asymétrique",
          "Pointe bulbeuse, pointe nasale trop affinée ou trop bombée",
          "Angle nasolabial trop ouvert, « nez de prognathisme »",
          "Nez volumineux avec bourrelet latéral marqué",
          "Gêne respiratoire liée à une déviation de cloison ou à un cornet hypertrophié",
          "Reprise d'une rhinoplastie antérieure non satisfaisante",
        ],
      },
      {
        id: "consultation",
        title: "La consultation",
        paragraphs: [
          "L'examen du nez, de la cloison, de la respiration nasale et de l'équilibre facial est complété par une analyse morphologique. Des photographies de profil, de face et de trois-quarts permettent de simuler le résultat envisagé.",
          "Les objectifs sont discutés et parfois modifiés : une intervention réussie est d'abord une intervention comprise et acceptée par le patient.",
        ],
      },
      {
        id: "preparation",
        title: "Préparation et suites",
        list: [
          "Consultation d'anesthésie et bilan pré-opératoire",
          "Arrêt de l'aspirine et des anti-inflammatoires sur avis médical",
          "Traitement préalable d'une infection nasale ou dentaire si présente",
          "Arrêt du tabac, qui freine la cicatrisation",
        ],
      },
      {
        id: "recovery",
        title: "Récupération",
        paragraphs: [
          "Une splinte ou un pansement nasal est laissé en place quelques jours. Les ecchymoses du visage apparaissent et s'estompent en une à deux semaines. La reprise du travail est possible au bout d'une semaine, et le sport après deux à trois semaines.",
          "Le résultat se stabilise entre 6 et 12 mois, le temps que les tissus se stabilisent et que l'œdème disparaisse complètement, notamment à la pointe du nez.",
        ],
      },
      {
        id: "risks",
        title: "Risques et limites",
        paragraphs: [
          "Les risques comprennent le saignement, l'hématome, l'infection, une réaction à l'anesthésie, des troubles de la sensibilité de la pointe, une asymétrie résiduelle, une déformation de la cloison (arête nasale) et, plus rarement, une perforation du septum.",
          "L'atteinte d'un résultat parfaitement symétrique n'est jamais garantie ; une reprise est parfois nécessaire.",
        ],
        list: [
          "Aspect gonflé de la pointe pendant plusieurs mois",
          "Cicatrice externe minime en cas d'approche transcolumellaire",
          "Révision possible, notamment sur la pointe",
          "Le nez peut changer légèrement d'aspect avec l'âge et le vieillissement cutané",
        ],
      },
    ],
    faqs: [
      {
        question: "La rhinoplastie est-elle douloureuse ?",
        answer:
          "L'opération est indolore grâce à l'anesthésie. Les suites sont plus modérées qu'on ne l'imagine : œdème du visage et ecchymoses pendant une semaine environ, sensation d'obstruction nasale et gêne lors du port de lunettes pendant les premiers jours.",
      },
      {
        question: "Peut-on corriger à la fois l'esthétique et la respiration ?",
        answer:
          "Oui : la septorhinoplastie associe le remodelage esthétique du nez au redressement de la cloison nasale lorsque celle-ci contribue à une obstruction. L'indication est évaluée lors de l'examen clinique.",
      },
      {
        question: "Quel est le bon moment pour une rhinoplastie ?",
        answer:
          "La croissance osseuse doit être achevée, généralement à partir de 16-17 ans chez la fille et de 17-18 ans chez le garçon. Une rhinoplastie fonctionnelle peut être réalisée plus tôt si un trouble respiratoire le justifie.",
      },
      {
        question: "Le résultat est-il définitif ?",
        answer:
          "Le nez continue d'évoluer légèrement avec l'âge et le vieillissement de la peau, notamment à la pointe. Un contrôle est proposé dans les mois qui suivent, puis annuellement pendant quelques années.",
      },
    ],
    seo: {
      title: "Rhinoplastie à Monastir et Tunisie",
      description:
        "Rhinoplastie : correction de la forme du nez, indications, préparation, récupération et risques. Chirurgien esthétique à Monastir, Dr Mehdi Ben Aicha.",
    },
  },
  {
    slug: "blepharoplastie",
    category: "chirurgie-esthetique",
    title: "Blépharoplastie",
    excerpt:
      "La blépharoplastie traite l'excès de peau des paupières et les signes de l'âge — pour rouvrir le regard.",
    image: "/images/blepharoplastie.webp",
    imageAlt:
      "Étude de l'harmonie du visage en chirurgie esthétique",
    featured: true,
    practical: {
      duration: "1 à 2 heures",
      anesthesia: "Anesthésie locale ou générale",
      setting: "Bloc opératoire, ambulatoire",
      results:
        "Paupières plus légères et regard plus ouvert, net entre 1 et 3 mois",
    },
    sections: [
      {
        id: "overview",
        title: "Présentation",
        paragraphs: [
          "La blépharoplastie est l'intervention de rajeunissement des paupières. Elle peut être supérieure (paupière supérieure), inférieure (paupière inférieure), ou concerner les deux. Elle traite l'excès de peau, le prolapsus de la graisse et, pour la paupière inférieure, l'aspect « poche » ou « rond » sous l'œil.",
          "C'est une chirurgie délicate : la paupière est une zone fine, très vascularisée et riche en terminaisons nerveuses, où la précision et la mesure sont déterminantes.",
        ],
      },
      {
        id: "intervention",
        title: "En quoi consiste l'intervention",
        paragraphs: [
          "L'excès de peau est dessiné puis excisé, les bosses des poches graisseuses sont repositionnées ou retirées, et les muscles sont suturés. Pour la paupière inférieure, la technique peut notamment être réalisée par voie transconjonctivale, qui évite toute cicatrice visible.",
        ],
        list: [
          "Excision de l'excès de peau de la paupière supérieure",
          "Traitement des hernies graisseuses (« poches »)",
          "Raffermissement de la peau de la paupière inférieure",
          "Traitement de l'œil cerné ou du xérisme selon indication",
        ],
      },
      {
        id: "indications",
        title: "Indications",
        list: [
          "Paupière supérieure tombante qui masque le pli palpébral",
          "Excès de peau et de tissu de la paupière supérieure",
          "Poches sous les yeux et aspect de sacs",
          "Paupière inférieure éversée ou insuffisamment couverte",
          "Œil cerné, peau fine et rides marquées",
        ],
      },
      {
        id: "consultation",
        title: "La consultation",
        paragraphs: [
          "L'examen ophtalmologique de la position du globe, de la qualité de la paupière et de la lubrification est essentiel. Il permet d'écarter une chute de la paupière supérieure qui contre-indiquerait un geste de relèvement.",
          "Le chirurgien discute l'aspect fonctionnel — la vision, l'astigmatisme, l'œil sec — autant que l'aspect esthétique, et détermine le geste le plus adapté.",
        ],
      },
      {
        id: "preparation",
        title: "Préparation et suites",
        list: [
          "Bilan ophtalmologique si nécessaire",
          "Arrêt de l'aspirine et des anticoagulants sur avis médical",
          "Protection solaire et arrêt du tabac",
          "Photographies de référence et plan de geste expliqué",
        ],
      },
      {
        id: "recovery",
        title: "Récupération",
        paragraphs: [
          "Les suites sont marquées par un œdème des paupières, des ecchymoses et une gêne visuelle temporaire, plus importante les premiers jours. Des compresses froides et une tête surélevée activent la résorption de l'œdème.",
          "Le retrait des fils a lieu entre cinq et sept jours. Les marques restent visibles pendant plusieurs semaines et se fondent généralement en deux à trois mois.",
        ],
      },
      {
        id: "risks",
        title: "Risques et limites",
        paragraphs: [
          "Les risques spécifiques comprennent une lésion de la cornée, la vision floue transitoire, l'astigmatisme induit, la rétraction de la paupière inférieure, l'insuffisance palpébrale (œil qui ne ferme pas complètement), une cicatrice visible et, rarement, une hémorragie rétrobulbaire.",
        ],
        list: [
          "Asymétrie résiduelle entre les deux yeux",
          "Œdème parfois prolongé, notamment le matin",
          "Irritation oculaire et sécheresse passagère",
          "Rétraction de la paupière inférieure dans les formes sévères",
        ],
      },
    ],
    faqs: [
      {
        question: "La blépharoplastie laisse-t-elle des cicatrices ?",
        answer:
          "La cicatrice de la paupière supérieure est une ligne fine, généralement camouflée dans le pli palpébral. Pour la paupière inférieure, la technique transconjonctivale (voie interne) ne laisse aucune cicatrice visible.",
      },
      {
        question: "Peut-on traiter l'œil cerné par la blépharoplastie ?",
        answer:
          "Seulement partiellement. Un œil cerné d'origine pigmentaire ou vasculaire ne relève pas de la chirurgie. Lorsque le cerne est lié à une hernie graisseuse, la blépharoplastie peut l'améliorer, mais d'autres traitements (toxine botulique, fillers) peuvent être indiqués en complément.",
      },
      {
        question: "Combien de temps dure l'œdème ?",
        answer:
          "L'œdème est maximal les premiers jours, puis diminue en une à deux semaines. Un léger gonflement matinal peut persister pendant plusieurs mois, en particulier le matin.",
      },
      {
        question: "Une blépharoplastie peut-elle corriger la vision ?",
        answer:
          "Oui, lorsque l'excès de peau de la paupière supérieure masque le champ visuel ou entrave la vision. C'est une indication médicale, distincte du besoin purement esthétique, et elle doit être documentée lors de la consultation.",
      },
    ],
    seo: {
      title: "Blépharoplastie à Monastir",
      description:
        "Blépharoplastie : indications, techniques des paupières supérieures et inférieures, récupération et risques. Chirurgien esthétique à Monastir.",
    },
  },
  {
    slug: "lipofilling",
    category: "chirurgie-esthetique",
    title: "Lipofilling",
    excerpt:
      "Le lipofilling utilise la graisse prélevée sur le patient pour redessiner et volumétriser certaines zones du visage ou du corps.",
    image: "/images/lipofilling.webp",
    imageAlt:
      "Illustration médicale de la silhouette en chirurgie esthétique",
    featured: true,
    practical: {
      duration: "1 à 3 heures selon les zones",
      anesthesia: "Anesthésie locale ou générale",
      setting: "Bloc opératoire, ambulatoire ou hospitalisation courte",
      results:
        "Volumes harmonisés et qualité de peau améliorée, visibles entre 1 et 6 mois",
    },
    sections: [
      {
        id: "overview",
        title: "Présentation",
        paragraphs: [
          "Le lipofilling, ou autogreffe de graisse, consiste à prélever du tissu adipeux sur une zone donneuse, à le traiter puis à le réinjecter dans une zone qui nécessite un apport de volume ou une amélioration de qualité de peau. C'est une technique autologue : le matériau greffé provient du patient lui-même.",
          "Le visage, les seins et le corps sont les principales indications. Le lipofilling est très souvent associé à une autre intervention : il complète le lifting, harmonise un lifting mammaire, ou corrige des dépressions post-traumatiques.",
        ],
      },
      {
        id: "intervention",
        title: "En quoi consiste l'intervention",
        paragraphs: [
          "La graisse est prélevée par aspiration douce (liposuction) sur des zones donneuses — ventre, hanches, cuisses — puis décantée, lavée et purifiée. Elle est ensuite réinjectée par micro-injections dans le plan sous-cutané, à l'aide de canules fines.",
        ],
        list: [
          "Prélèvement de la graisse sur une zone donneuse",
          "Décantation, lavage et purification du tissu adipeux",
          "Réinjection en plusieurs couches successives pour une prise homogène",
          "Modelage précis et symétrique de la zone traitée",
        ],
      },
      {
        id: "indications",
        title: "Indications",
        list: [
          "Comblement des creux du visage (joues, tempes, cernes)",
          "Amélioration de la qualité et de l'éclat de la peau",
          "Augmentation mammaire modérée ou reprise après prothèse",
          "Correction des dépressions et des asymétries localisées",
          "Traitement d'une atrophie après une chirurgie reconstructrice",
        ],
      },
      {
        id: "consultation",
        title: "La consultation",
        paragraphs: [
          "L'examen identifie les zones à traiter, les zones donneuses disponibles et la qualité de la peau. Le chirurgien précise le volume nécessaire, le nombre de séances envisageables et les limites du volume injectable dans chaque zone.",
          "La conservation des tissus prélevés permettant une seconde injection, la stratégie en plusieurs temps est souvent privilégiée.",
        ],
      },
      {
        id: "preparation",
        title: "Préparation et suites",
        list: [
          "Bilan pré-opératoire et bilan de coagulation",
          "Arrêt de l'aspirine et des anticoagulants sur avis médical",
          "Arrêt du tabac pour optimiser la prise de greffe",
          "Compression des zones donneuses pendant plusieurs semaines",
        ],
      },
      {
        id: "recovery",
        title: "Récupération",
        paragraphs: [
          "Les suites comportent des ecchymoses et un œdème des zones traitées et des zones donneuses, une gêne passagère à la marche et un sentiment de tension. L'essentiel de la résorption de l'œdème se fait en une à deux semaines.",
          "Les résultats définitifs s'apprécient entre trois et six mois, le temps que la greffe se vascularise et se stabilise.",
        ],
      },
      {
        id: "risks",
        title: "Risques et limites",
        paragraphs: [
          "Comme toute intervention ayant un geste d'aspiration, le lipofilling comporte un risque d'hématome, d'infection, de contusion et, rarement, d'embolie si un vaisseau est lésé lors de l'injection. Une résorption partielle de la graisse est la règle et doit être anticipée.",
        ],
        list: [
          "Résorption variable de la graisse injectée",
          "Asymétrie possible, corrigible par une séance complémentaire",
          "Nodules ou irrégularités transitoires du niveau des greffes",
          "Contusion marquée des zones donneuses",
        ],
      },
    ],
    faqs: [
      {
        question: "La graisse injectée est-elle durable ?",
        answer:
          "Une partie est réabsorbée naturellement. Les cellules adipeuses qui survivent et se vascularisent restent en place durablement, ce qui explique que le résultat se stabilise au bout de quelques mois. Une seconde séance de complément est fréquente.",
      },
      {
        question: "Peut-on augmenter les seins par lipofilling ?",
        answer:
          "Oui, pour une augmentation modérée ou pour remplacer une prothèse. Il faut disposer d'un contingent de graisse suffisant. Le chirurgien évalue ce point lors de la consultation et discute l'alternative prothétique si nécessaire.",
      },
      {
        question: "Le lipofilling fait-il mal ?",
        answer:
          "La zone donneuse et la zone traitée présentent des courbatures et des ecchymoses pendant plusieurs jours. Les sensibilités restent présentes dans les semaines qui suivent.",
      },
      {
        question: "Y a-t-il un risque de rejet ?",
        answer:
          "Non. Il n'existe pas de rejet puisque le greffon est issu du patient lui-même. Une infection ou une réaction inflammatoire locale restent possibles et sont prises en charge rapidement.",
      },
    ],
    seo: {
      title: "Lipofilling à Monastir",
      description:
        "Lipofilling : autogreffe de graisse pour le visage et le corps, indications, déroulement, récupération et risques. Dr Mehdi Ben Aicha, Monastir.",
    },
  },
  {
    slug: "brachioplastie",
    category: "chirurgie-esthetique",
    title: "Brachioplastie",
    excerpt:
      "La brachioplastie corrige le relâchement de la peau des bras, souvent après une perte de poids importante ou une chirurgie bariatrique.",
    image: "/images/brachioplastie.webp",
    imageAlt:
      "Illustration médicale de la silhouette en chirurgie esthétique",
    featured: false,
    practical: {
      duration: "1 h 30 à 3 heures",
      anesthesia: "Anesthésie générale",
      setting: "Bloc opératoire avec hospitalisation courte fréquente",
      results:
        "Contour des bras redessiné, visible entre 2 et 6 mois",
    },
    sections: [
      {
        id: "overview",
        title: "Présentation",
        paragraphs: [
          "La brachioplastie est l'intervention de correction du relâchement de la peau des bras. Elle s'adresse aux patients dont la peau a perdu son élasticité — après une perte de poids importante, une chirurgie bariatrique, une grossesse ou le vieillissement.",
          "Le geste retire l'excès de peau et de tissu sous-cutané, et repositionne les tissus profonds afin de redessiner le contour du bras. C'est une intervention à cicatrice visible dans la région axillaire et interne du bras.",
        ],
      },
      {
        id: "intervention",
        title: "En quoi consiste l'intervention",
        paragraphs: [
          "L'incision suit la ligne axillaire puis descend sur la face interne du bras. La peau est décollée des plans profonds, l'excès est excisé, et les tissus sont suturés en deux plans afin de limiter la tension.",
          "Une liposuccion associée peut compléter le geste lorsque des adiposités localisées persistent.",
        ],
        list: [
          "Excision de l'excès de peau et de tissu sous-cutané",
          "Liposuccion complémentaire si nécessaire",
          "Suture en deux plans pour réduire la tension",
          "Recherche d'une cicatrice la plus discrète possible, dans le pli axillaire",
        ],
      },
      {
        id: "indications",
        title: "Indications",
        list: [
          "Relâchement cutané des bras après perte de poids importante",
          "Excès de peau résiduel après chirurgie bariatrique",
          "Perte d'élasticité cutanée liée à l'âge ou à l'hérédité",
          "Aspect de « bras pendants » avec peau fripée",
          "Excès de peau du bras effaçant le relief entre le bras et le thorax",
        ],
      },
      {
        id: "consultation",
        title: "La consultation",
        paragraphs: [
          "La consultation mesure la laxité cutanée, localise l'excès de tissu et évalue les zones donneuses. La position des bras au repos et en abduction est observée, car elle conditionne la position de la cicatrice.",
          "Le chirurgien explique la longueur de la cicatrice, le risque de tension et de nécrose marginale, et la nécessité d'un soutien-gaine dans les semaines qui suivent.",
        ],
      },
      {
        id: "preparation",
        title: "Préparation et suites",
        list: [
          "Perte de poids stabilisée avant d'envisager l'intervention",
          "Bilan pré-opératoire et consultation d'anesthésie",
          "Arrêt du tabac pour limiter le risque de nécrose cutanée",
          "Arrêt de l'aspirine et des anticoagulants sur avis médical",
        ],
      },
      {
        id: "recovery",
        title: "Récupération",
        paragraphs: [
          "Les suites sont plus longues que pour une intervention faciale : drainage des écoulements, œdème et ecchymoses, et port d'un gilet de compression. Les fils sont retirés vers dix à quinze jours.",
          "La reprise du travail est possible après deux à trois semaines ; l'activité sportive plus intense après un mois.",
        ],
      },
      {
        id: "risks",
        title: "Risques et limites",
        paragraphs: [
          "Les risques spécifiques sont la nécrose cutanée marginale, l'ouverture de la cicatrice, l'hématome, l'infection, une lymphorrhée et une asymétrie. Le tabac est le principal facteur de risque de complications cutanées.",
        ],
        list: [
          "Cicatrice longue et visible, notamment en cas d'excès de peau important",
          "Risque de tension et de nécrose marginale accru par le tabac et le diabète",
          "Écoulements lymphatiques et nécessité du port d'une compression",
          "Résultat apparent après stabilisation du poids",
        ],
      },
    ],
    faqs: [
      {
        question: "La cicatrice est-elle très visible ?",
        answer:
          "La cicatrice est placée dans le pli axillaire puis sur la face interne du bras, là où elle est la moins visible. Elle s'atténue avec le temps mais reste souvent plus large que sur d'autres zones du corps.",
      },
      {
        question: "Faut-il avoir perdu du poids avant l'opération ?",
        answer:
          "Oui, c'est recommandé. Une brachioplastie sur un poids encore instable expose à un résultat décevant : elle peut devoir être reprise. Idéalement, le poids est stabilisé depuis au moins six mois.",
      },
      {
        question: "Quand les fils sont-ils retirés ?",
        answer:
          "Ils sont généralement retirés entre dix et quinze jours. Un drainage peut être laissé en place quelques jours supplémentaires s'il y a un écoulement.",
      },
      {
        question: "Le port du gilet de compression est-il obligatoire ?",
        answer:
          "Il est vivement recommandé pendant les premières semaines : il soutient les tissus, limite l'œdème et améliore le rendu de la cicatrice.",
      },
    ],
    seo: {
      title: "Brachioplastie à Monastir",
      description:
        "Brachioplastie : correction du relâchement de la peau des bras, préparation, récupération, risques et cicatrices. Dr Mehdi Ben Aicha, Monastir.",
    },
  },
  {
    slug: "otoplastie",
    category: "chirurgie-esthetique",
    title: "Otoplastie",
    excerpt:
      "L'otoplastie corrige les oreilles décollées ou déformées pour harmoniser le profil de face.",
    image: "/images/otoplastie.webp",
    imageAlt: "Consultation dans un cabinet de chirurgie esthétique",
    featured: false,
    practical: {
      duration: "1 à 2 heures",
      anesthesia: "Anesthésie locale ou générale (selon l'âge)",
      setting: "Bloc opératoire, ambulatoire",
      results:
        "Oreille repositionnée, résultat visible entre 3 et 6 mois",
    },
    sections: [
      {
        id: "overview",
        title: "Présentation",
        paragraphs: [
          "L'otoplastie est une intervention de correction de la forme de l'oreille. Elle est indiquée en cas d'oreilles décollées (prominences auriculaires), d'une asymétrie marquée entre les deux oreilles, d'oreilles déformées — congenitales ou après traumatisme — ou d'une insatisfaction durable quant à la taille ou à la forme.",
          "L'oreille présente une coquille cartilagineuse, ce qui rend ses proportions assez variables d'une personne à l'autre. La correction vise à obtenir une symétrie discrète, en respectant l'angle auriculo-temporal.",
        ],
      },
      {
        id: "intervention",
        title: "En quoi consiste l'intervention",
        paragraphs: [
          "L'incision est réalisée derrière l'oreille, dans le sillon rétro-auriculaire. Le cartilage est remodelé — par excision, modelage ou repositionnement — afin de rapprocher l'oreille de la tête et de redéfinir les plis de l'oreille.",
        ],
        list: [
          "Dissection et remodelage du cartilage auriculaire",
          "Repositionnement du lobe, souvent déformé",
          "Fixation de l'angle auriculo-temporal",
          "Suture fine dans le sillon rétro-auriculaire",
        ],
      },
      {
        id: "indications",
        title: "Indications",
        list: [
          "Oreilles décollées, avec un angle auriculo-temporal trop important",
          "Asymétrie marquée entre les deux oreilles",
          "Oreilles de grande taille ou déformées",
          "Déformation post-traumatique ou après piercing",
          "Dissatisfaction ancienne et stable concernant l'aspect des oreilles",
        ],
      },
      {
        id: "consultation",
        title: "La consultation",
        paragraphs: [
          "L'examen évalue la forme du cartilage, l'angle de l'oreille, la symétrie avec la tête et le visage, ainsi que la qualité de la peau. Le résultat désiré est discuté, en tenant compte de la forme naturelle du visage.",
          "Chez l'enfant, l'indication est discutée avec la famille et la possibilité d'une correction précoce est évaluée en fonction de la croissance du cartilage.",
        ],
      },
      {
        id: "preparation",
        title: "Préparation et suites",
        list: [
          "Photographies de référence et plan de geste",
          "Arrêt de l'aspirine et des anticoagulants sur avis médical",
          "Cheveux longs à prévoir, pour ne pas gêner les pansements",
          "Bilan pré-opératoire, notamment chez l'enfant",
        ],
      },
      {
        id: "recovery",
        title: "Récupération",
        paragraphs: [
          "Un bandeau compressif est porté pendant une à deux semaines. Les suites comportent un gonflement des oreilles, des ecchymoses et une gêne pour dormir sur le côté opéré, les premiers jours.",
          "Le résultat se stabilise en trois à six mois ; le port du casque est à éviter pendant le premier mois.",
        ],
      },
      {
        id: "risks",
        title: "Risques et limites",
        paragraphs: [
          "Les risques comprennent l'hématome, l'infection, la nécrose partielle du cartilage (exceptionnelle), une cicatrice visible derrière l'oreille, une asymétrie résiduelle ou une correction insuffisante.",
        ],
        list: [
          "Cicatrice rétro-auriculaire, en général discrète",
          "Persistence d'un certain degré de prominence chez les patients à cartilage rigide",
          "Correction asymétrique nécessitant parfois une reprise",
          "Nécrose du cartilage très rare mais grave",
        ],
      },
    ],
    faqs: [
      {
        question: "L'otoplastie est-elle douloureuse ?",
        answer:
          "L'intervention est indolore. Les suites comportent un gonflement et une gêne modérée pendant quelques jours, avec un inconfort lié au port du bandeau la première semaine.",
      },
      {
        question: "À partir de quel âge peut-on se faire opérer ?",
        answer:
          "La correction peut être envisagée dès l'âge de 5-6 ans si la déformation est importante, afin d'éviter les moqueries à l'école. Il faut toutefois attendre que l'enfant puisse participer aux soins.",
      },
      {
        question: "Les oreilles décollées peuvent-elles revenir ?",
        answer:
          "Le cartilage remodelé tend à conserver sa nouvelle forme. Une légère récurrence de la prominence est possible dans les mois qui suivent, notamment si le cartilage est très souple ou si le port d'un casque est fréquent.",
      },
      {
        question: "La cicatrice est-elle visible ?",
        answer:
          "La cicatrice se situe derrière l'oreille, dans le sillon rétro-auriculaire. Elle est discrète avec le temps, mais elle peut être légèrement visible chez les personnes à peau claire.",
      },
    ],
    seo: {
      title: "Otoplastie à Monastir",
      description:
        "Otoplastie : correction des oreilles décollées et déformées, consultation, récupération et risques. Chirurgien esthétique à Monastir, Tunisie.",
    },
  },
  {
    slug: "chirurgie-mammaire",
    category: "chirurgie-esthetique",
    title: "Chirurgie mammaire",
    excerpt:
      "Augmentation, réduction ou lifting mammaire : une chirurgie adaptée à l'anatomie, au style de vie et à la demande.",
    image: "/images/chirurgie-mammaire.webp",
    imageAlt:
      "Illustration médicale de la silhouette en chirurgie esthétique",
    featured: true,
    practical: {
      duration: "1 h 30 à 3 heures",
      anesthesia: "Anesthésie générale",
      setting: "Bloc opératoire, avec hospitalisation courte fréquente",
      results:
        "Silhouette thoracique harmonisée, visible entre 2 et 6 mois",
    },
    sections: [
      {
        id: "overview",
        title: "Présentation",
        paragraphs: [
          "La chirurgie mammaire regroupe l'augmentation, la réduction et le lifting (remodelage) mammaire. Le choix de l'intervention dépend de la taille, de la forme, de la ptose mammaire, de l'élasticité de la peau et de la demande de la patiente.",
          "L'augmentation se fait par pose de prothèses, par transfert de graisse ou par technique combinée. La réduction traite l'hypertrophie et le ptose, en remodelant la glande et en repositionnant le mamelon. Le lifting redresse et retend la peau.",
        ],
      },
      {
        id: "intervention",
        title: "En quoi consiste l'intervention",
        paragraphs: [
          "L'incision est réalisée dans le sillon sous-mammaire, autour de l'aréole ou dans le pli axillaire selon la technique et le résultat recherché. La prothèse est positionnée dans le plan choisi — derrière le muscle pectoral ou devant — afin d'obtenir un remplissage naturel.",
        ],
        list: [
          "Augmentation par prothèse (rétropectorale ou préglandulaire) ou par lipofilling",
          "Réduction mammaire avec repositionnement du mamelon",
          "Lifting mammaire avec retension de la peau",
          "Traitement associé d'une asymétrie ou d'une ptose asymétrique",
        ],
      },
      {
        id: "indications",
        title: "Indications",
        list: [
          "Volume mammaire insuffisant par rapport à la morphologie",
          "Ptose mammaire après amaigrissement, grossesse ou vieillissement",
          "Hypertrophie mammaire avec douleurs dorsales et изменения de posture",
          "Asymétrie mammaire marquée",
          "Reprise d'une chirurgie mammaire antérieure",
        ],
      },
      {
        id: "consultation",
        title: "La consultation",
        paragraphs: [
          "L'examen mesure la base mammaire, la distance sterno-mamelon, la projection, l'élasticité cutanée et l'existence de ptose. La taille, la forme et le volume de la prothèse sont discutés, en tenant compte de la morphologie thoracique et du style de vie.",
          "Le chirurgien explique les alternatives, la durée de vie des prothèses, les contrôles de suivi et les risques propres à chaque option.",
        ],
      },
      {
        id: "preparation",
        title: "Préparation et suites",
        list: [
          "Mammographie et bilan pré-opératoire selon l'âge et les antécédents",
          "Arrêt du tabac et de l'aspirine sur avis médical",
          "Organisation du soutien post-opératoire et du port du soutien-gaine",
          "Examen dentaire si implant mammaire envisagé (rare)",
        ],
      },
      {
        id: "recovery",
        title: "Récupération",
        paragraphs: [
          "Les suites comportent un œdème important, des ecchymoses et une sensibilité alvéolaire transitoire. Le soutien-gaine est porté en continu pendant plusieurs semaines. Les fils sont retirés vers dix à quinze jours.",
          "La reprise du travail est possible après une à deux semaines ; la reprise sportive progressive après un mois.",
        ],
      },
      {
        id: "risks",
        title: "Risques et limites",
        paragraphs: [
          "Les risques comprennent l'hématome, l'infection, la nécrose cutanée ou du mamelon, la déformation de la cicatrice (souvent hypertrophique), l'insensibilité du mamelon, l'asymétrie, la rupture de prothèse à long terme et la contracture capsulaire — responsable de l'aspect ferme de la prothèse.",
        ],
        list: [
          "Contracture capsulaire pouvant imposer un remplacement de prothèse",
          "Asymétrie résiduelle ou modification de la position avec le temps",
          "Perte de sensibilité du mamelon, souvent définitive",
          "Cicatrice sous-mammaire, visible mais souvent discrète",
        ],
      },
    ],
    faqs: [
      {
        question: "Prothèse ou lipofilling : comment choisir ?",
        answer:
          "La prothèse apporte un volume stable et prévisible, adapté aux volumes importants. Le lipofilling offre un résultat plus naturel et une cicatrice minimale, mais son volume est limité par le contingent disponible et une partie est réabsorbée. La consultation permet de trancher.",
      },
      {
        question: "Combien de temps dure une prothèse mammaire ?",
        answer:
          "Les prothèses actuelles durent en moyenne 10 à 15 ans, mais cela dépend du type de prothèse, de la technique de pose et du mode de vie. Un contrôle périodique est recommandé, notamment par échographie.",
      },
      {
        question: "Puis-je allaiter après une chirurgie mammaire ?",
        answer:
          "Une augmentation ou un lifting n'empêche pas l'allaitement en général. En revanche, une réduction qui sectionne les galactophores ou une mastectomie avec reconstruction le peut. Ce point doit être abordé avant l'intervention.",
      },
      {
        question: "Le lifting mammaire laisse-t-il des cicatrices ?",
        answer:
          "Il laisse une cicatrice horizontale sous le sein, plus une cicatrice péri-aréolaire dans certains cas. Sa qualité dépend de la tension cutanée et de la cicatrisation, qui sont mieux contrôlées chez les non-fumeurs.",
      },
    ],
    seo: {
      title: "Chirurgie mammaire à Monastir",
      description:
        "Chirurgie mammaire : augmentation, réduction et lifting mammaire, préparation, récupération et risques. Dr Mehdi Ben Aicha, chirurgien esthétique à Monastir.",
    },
  },
  {
    slug: "abdominoplastie",
    category: "chirurgie-esthetique",
    title: "Abdominoplastie",
    excerpt:
      "L'abdominoplastie retire l'excès de peau et de graisse de l'abdomen et retend la paroi abdominale.",
    image: "/images/abdominoplastie.webp",
    imageAlt:
      "Illustration médicale de la silhouette en chirurgie esthétique",
    featured: true,
    practical: {
      duration: "2 à 3 heures",
      anesthesia: "Anesthésie générale",
      setting: "Bloc opératoire, avec hospitalisation courte fréquente",
      results:
        "Abdomen plus plat, résultat visible entre 3 et 6 mois",
    },
    sections: [
      {
        id: "overview",
        title: "Présentation",
        paragraphs: [
          "L'abdominoplastie est une intervention de chirurgie de la silhouette qui vise à retirer l'excès de peau et de tissu adipeux de l'abdomen, et à retendre les muscles de la paroi abdominale lorsqu'ils sont diastasés.",
          "Elle s'adresse aux patients dont la peau a perdu son élasticité — après une grossesse, une perte de poids importante, une chirurgie bariatrique — et ne constitue pas un traitement du surpoids : une stabilisation pondérale préalable est indispensable.",
        ],
      },
      {
        id: "intervention",
        title: "En quoi consiste l'intervention",
        paragraphs: [
          "L'incision est horizontale, à la limite du pubis, et s'étend latéralement. La peau et la graisse sont décollées jusqu'à la ligne des côtes, la paroi abdominale est raffermie par suture des muscles, puis l'excès de peau est excisé et repositionné.",
          "Une liposuccion associée est fréquente pour traiter les zones latérales et les « poignées d'amour » (flancs).",
        ],
        list: [
          "Exérèse de l'excès de peau abdominale inférieur",
          "Raffermissement de la paroi abdominale par suture musculaire",
          "Liposuccion abdominale et de la région des flancs",
          "Création de l'ombilic et repositionnement du tissu",
        ],
      },
      {
        id: "indications",
        title: "Indications",
        list: [
          "Excès de peau abdominale inférieur après grossesse ou amaigrissement",
          "Diastase des muscles droits de l'abdomen",
          "Abdominoplastie après chirurgie bariatrique",
          "Asymétrie du galbe abdominal ou excédent de peau en « tablier »",
          "Ombilique, hernie ou eventration abdominale associée",
        ],
      },
      {
        id: "consultation",
        title: "La consultation",
        paragraphs: [
          "L'examen évalue la laxité cutanée, l'écart entre les muscles, l'ombilic, la présence d'une hernie et la répartition de la graisse. Le chirurgien discute de la cicatrice qui en résultera et de sa position sur la ligne du bikini.",
          "Une analyse de la silhouette globale est effectuée : une abdominoplastie isolée ne convient pas à toutes les situations, et une liposuccion associée ou un geste complémentaire peut être nécessaire.",
        ],
      },
      {
        id: "preparation",
        title: "Préparation et suites",
        list: [
          "Poids stabilisé depuis au moins six mois",
          "Bilan pré-opératoire et consultation d'anesthésie",
          "Arrêt du tabac : il conditionne la qualité de la cicatrice",
          "Organisation du retour à domicile et du soutien abdominal",
        ],
      },
      {
        id: "recovery",
        title: "Récupération",
        paragraphs: [
          "Les suites sont importantes : œdème, ecchymoses, douleurs abdominales, gêne à la marche et en position assise pendant les premiers jours. Un pansement compressif ou une ceinture abdominale est porté pendant plusieurs semaines.",
          "Les fils sont retirés vers dix à quinze jours. La reprise du travail est possible après deux semaines, et l'activité physique plus intense après un à deux mois.",
        ],
      },
      {
        id: "risks",
        title: "Risques et limites",
        paragraphs: [
          "Les risques comprennent l'hématome, l'infection, la nécrose cutanée et l'auréole (favorisées par le tabac et le diabète), la lymphorrée, la sérome, la déformation de la cicatrice et les troubles de la sensibilité de l'abdomen inférieur.",
        ],
        list: [
          "Cicatrice basse et horizontale, dimensionnée selon l'excès de peau",
          "Risque de nécrose cutanée et de sérome accru par le tabac et l'obésité",
          "Engourdissement de la peau sous-ombilicale, souvent durable",
          "Déformation possible en cas de cicatrisation atypique",
        ],
      },
    ],
    faqs: [
      {
        question: "L'abdominoplastie fait-elle mal ?",
        answer:
          "L'opération est indolore. Les suites sont en revanche marquées par des douleurs abdominales, des tensions et une gêne pour marcher pendant les premiers jours, calmées par un traitement antalgique adapté.",
      },
      {
        question: "La cicatrice est-elle visible ?",
        answer:
          "La cicatrice est basse, à la limite du pubis, et reste dans la zone du bikini. Sa qualité dépend fortement de l'absence de tabac et du respect des soins post-opératoires.",
      },
      {
        question: "Faut-il avoir perdu tout son poids avant l'opération ?",
        answer:
          "Idéalement oui. Une perte de poids importante après une abdominoplastie déforme la cicatrice et le résultat. La stabilité pondérale est un prérequis de la prise en charge.",
      },
      {
        question: "Y a-t-il un risque de troubles de la sensibilité ?",
        answer:
          "Oui, l'engourdissement de la peau sous-ombilicale est fréquent et peut persister plusieurs mois, parfois définitivement. Il s'atténue généralement avec le temps.",
      },
    ],
    seo: {
      title: "Abdominoplastie à Monastir",
      description:
        "Abdominoplastie : excision de l'excès de peau abdominale, raffermissement de la paroi, récupération et risques. Dr Mehdi Ben Aicha, Monastir.",
    },
  },
  {
    slug: "liposuccion",
    category: "chirurgie-esthetique",
    title: "Liposuccion",
    excerpt:
      "La liposuccion retire des amas de graisse localisés et résistants à l'effort, en sculptant la silhouette.",
    image: "/images/liposuccion.webp",
    imageAlt:
      "Illustration médicale de la silhouette en chirurgie esthétique",
    featured: false,
    practical: {
      duration: "1 à 3 heures selon les zones",
      anesthesia: "Anesthésie locale avec sédation ou anesthésie générale",
      setting: "Bloc opératoire, ambulatoire ou hospitalisation courte",
      results:
        "Silhouette redessinée, stabilisée entre 3 et 6 mois",
    },
    sections: [
      {
        id: "overview",
        title: "Présentation",
        paragraphs: [
          "La liposuccion est une technique de chirurgie de la silhouette qui consiste à aspirer des dépôts de graisse localisés et difficiles à réduire par l'exercice ou le régime.",
          "Il s'agit d'une chirurgie de remodelage, non de traitement de l'obésité : la qualité de la peau conditionne le résultat, et une bonne élasticité est nécessaire pour éviter un aspect irrégulier de la silhouette.",
        ],
      },
      {
        id: "intervention",
        title: "En quoi consiste l'intervention",
        paragraphs: [
          "La graisse est aspirée par de fines canules introduites par de petites incisions. La technique tumescente — infiltration préalable d'un liquide anesthésiant et vasoconstricteur — est la plus répandue : elle limite le saignement et l'œdème.",
        ],
        list: [
          "Aspiration des graisses localisées (ventre, flancs, cuisses, hanches, menton)",
          "Technique tumescente pour limiter le saignement",
          "Modelage progressif et symétrique de la zone traitée",
          "Traitement associé du relâchement cutané si le cas le justifie",
        ],
      },
      {
        id: "indications",
        title: "Indications",
        list: [
          "Dépôts de graisse localisés et stables dans le temps",
          "Absence de réponse au régime et à l'activité physique",
          "Rondeurs, adiposité localisée",
          "Asymétries de la silhouette ou du contour facial",
          "Lipomatose localisée chez l'homme (ventre, flancs, poitrine)",
        ],
      },
      {
        id: "consultation",
        title: "La consultation",
        paragraphs: [
          "L'examen évalue la qualité de la peau, l'élasticité, la répartition des graisses et l'existence d'une lipodystrophie. Le chirurgien dessine les zones à traiter et discute du nombre de zones traitables en une séance.",
          "Un projet global de silhouette est discuté : certaines situations relèvent d'une abdominoplastie ou d'une brachioplastie plutôt que d'une liposuccion.",
        ],
      },
      {
        id: "preparation",
        title: "Préparation et suites",
        list: [
          "Bilan pré-opératoire et consultation d'anesthésie",
          "Arrêt de l'aspirine et des anticoagulants sur avis médical",
          "Arrêt du tabac pour limiter les complications cutanées",
          "Port d'un vêtement de compression après l'intervention",
        ],
      },
      {
        id: "recovery",
        title: "Récupération",
        paragraphs: [
          "Les suites comportent un œdème parfois important, des ecchymoses, des courbatures et des écoulements. Le vêtement de compression est indispensable pendant plusieurs semaines. Les douleurs sont généralement supportables par les antalgiques.",
          "Le résultat se stabilise entre trois et six mois, le temps que l'œdème se résorbe et que la peau se retende.",
        ],
      },
      {
        id: "risks",
        title: "Risques et limites",
        paragraphs: [
          "Les risques comprennent l'hématome, l'infection, la nécrose cutanée, la sérome, les irrégularités de surface, l'hyperpigmentation ou l'hypopigmentation, les asymétries et, rarement, une embolie ou une lésion des nerfs sensitifs.",
        ],
        list: [
          "Irrégularités du contour si la peau est de mauvaise qualité",
          "Écoulement lymphatique et sérome post-opératoire",
          "Résultats asymétriques nécessitant une reprise",
          "La liposuccion ne traite pas le relâchement cutané ni la cellulite",
        ],
      },
    ],
    faqs: [
      {
        question: "La liposuccion fait-elle maigrir ?",
        answer:
          "Non. Elle retire des dépôts de graisse localisés et modifie la silhouette, mais elle ne traite pas le surpoids ni ses conséquences. Un poids stabilisé et une bonne élasticité cutanée conditionnent un résultat harmonieux.",
      },
      {
        question: "Peut-on traiter la cellulite par liposuccion ?",
        answer:
          "La cellulite est un phénomène de la peau et du tissu sous-cutané, avec des facteurs vasculaires et conjonctifs. La liposuccion peut améliorer l'aspect visuel dans certains cas, mais elle ne la traite pas en profondeur et ne dispense pas d'un traitement médical.",
      },
      {
        question: "Combien de temps dure le résultat ?",
        answer:
          "Les cellules adipeuses retirées ne se recomposent pas : le résultat est durable si le poids reste stable. Une reprise modérée est possible si les conditions changent.",
      },
      {
        question: "Peut-on associer liposuccion et abdominoplastie ?",
        answer:
          "Oui, c'est une association fréquente et souvent la plus logique : la liposuccion traite la graisse, l'abdominoplastie traite l'excès de peau et la laxité. Le geste est planifié en bloc opératoire unique.",
      },
    ],
    seo: {
      title: "Liposuccion à Monastir",
      description:
        "Liposuccion : technique tumescente, zones traitées, récupération et risques. Chirurgie de la silhouette à Monastir, Dr Mehdi Ben Aicha.",
    },
  },
  {
    slug: "gynecomastie",
    category: "chirurgie-esthetique",
    title: "Gynécomastie",
    excerpt:
      "La gynécomastie corrige l'hyperdéveloppement du tissu mammaire chez l'homme, par exérèse ou par lipofilling.",
    image: "/images/gynecomastie.webp",
    imageAlt:
      "Illustration médicale de la silhouette en chirurgie esthétique",
    featured: false,
    practical: {
      duration: "1 à 2 heures",
      anesthesia: "Anesthésie locale avec sédation ou anesthésie générale",
      setting: "Bloc opératoire, ambulatoire ou hospitalisation courte",
      results:
        "Poitrine redessinée, visible entre 1 et 3 mois",
    },
    sections: [
      {
        id: "overview",
        title: "Présentation",
        paragraphs: [
          "La gynécomastie est l'hyperdéveloppement du tissu mammaire chez l'homme. Elle se manifeste par un volume et/ou une consistance anormale de la glande, souvent unilatérale ou asymétrique, avec un aspect de ptose et de peau excédentaire.",
          "Avant toute chirurgie, un bilan clinique et hormonal recherche une cause identifiable — d'origine hormonale, médicamenteuse, ou liée à une condition générale — car certaines situations relèvent d'un traitement médical et non chirurgical.",
        ],
      },
      {
        id: "intervention",
        title: "En quoi consiste l'intervention",
        paragraphs: [
          "L'approche est aréolaire ou péri-aréolaire. La glande mammaire est dissectée et retirée, puis la peau est redessinée et les pectoraux suturés. Liposuccion et lipofilling peuvent compléter le geste pour harmoniser le contour.",
        ],
        list: [
          "Exérèse de la glande mammaire par voie aréolaire ou péri-aréolaire",
          "Liposuccion et lipofilling complémentaire pour harmoniser le contour",
          "Traitement de l'excès de peau et de la ptose",
          "Recherche étiologique avant toute indication chirurgicale",
        ],
      },
      {
        id: "indications",
        title: "Indications",
        list: [
          "Glandes hypertrophiques persistantes malgré une reprise de l'activité physique",
          "Asymétrie mammaire marquée ou gêne esthétique majeure",
          "Ptose mammaire masculine",
          "Douleur ou tension dans la glande",
          "Gynécomastie fibreuse non réversible spontanément",
        ],
      },
      {
        id: "consultation",
        title: "La consultation",
        paragraphs: [
          "L'examen recherche une cause hormonale ou médicamenteuse, évalue la qualité de la peau et l'importance de la ptose. Des examens complémentaires (bilan hormonal, échographie) sont demandés si nécessaire.",
          "Le chirurgien explique clairement les limites du résultat : une intervention ne permet pas de supprimer une peau excédentaire de façon illimitée, et une symétrisation par lipofilling peut être nécessaire.",
        ],
      },
      {
        id: "preparation",
        title: "Préparation et suites",
        list: [
          "Bilan hormonal et échographie si indiqués",
          "Bilan pré-opératoire et consultation d'anesthésie",
          "Arrêt de l'aspirine et des anticoagulants sur avis médical",
          "Arrêt du tabac pour optimiser la cicatrisation",
        ],
      },
      {
        id: "recovery",
        title: "Récupération",
        paragraphs: [
          "Les suites sont généralement simples : ecchymoses, œdème modéré et sensibilité des aréoles pendant quelques semaines. Le port d'un soutien-gaine est recommandé pendant un mois.",
          "La reprise du travail est possible au bout de quelques jours ; le sport après deux à trois semaines.",
        ],
      },
      {
        id: "risks",
        title: "Risques et limites",
        paragraphs: [
          "Les risques comprennent l'hématome, l'infection, la nécrose ou la rétraction du mamelon, une perte de sensibilité de l'aréole, une asymétrie et des cicatrices péri-aréolaires.",
        ],
        list: [
          "Rétraction de l'aréole ou forme anormale du mamelon",
          "Perte partielle de la sensibilité de l'aréole",
          "Cicatrice péri-aréolaire visible dans les premiers mois",
          "Résultat asymétrique si la ptose est importante",
        ],
      },
    ],
    faqs: [
      {
        question: "La gynécomastie se traite-t-elle par le sport ?",
        answer:
          "Une gynécomastie glandulaire ne disparaît pas par l'exercice. La muscularisation réduit l'aspect de la silhouette, mais seule la chirurgie retire la glande. Un bilan hormonal reste indispensable avant toute intervention.",
      },
      {
        question: "La cicatrice est-elle visible ?",
        answer:
          "La cicatrice est circonscrite à la zone péri-aréolaire et s'estompe avec le temps, mais elle peut rester visible chez les sujets à peau claire. L'abord par le mamelon limite l'empreinte.",
      },
      {
        question: "L'opération est-elle douloureuse ?",
        answer:
          "L'intervention est indolore. Les suites comportent des ecchymoses, un gonflement et une sensibilité des mamelons pendant quelques semaines, avec un port de soutien-gaine.",
      },
      {
        question: "Le résultat est-il définitif ?",
        answer:
          "Oui, la glande retirée ne revient pas. Une reprise partielle est possible si le tissu résiduel réagit, mais c'est peu fréquent. Les contrôles à 6 mois et à un an permettent de vérifier la stabilité.",
      },
    ],
    seo: {
      title: "Gynécomastie à Monastir",
      description:
        "Gynécomastie : traitement chirurgical de l'hyperdéveloppement mammaire masculin, bilan étiologique, récupération et risques. Dr Mehdi Ben Aicha.",
    },
  },
  {
    slug: "greffe-des-cheveux",
    category: "chirurgie-esthetique",
    title: "Greffe des cheveux",
    excerpt:
      "La greffe de cheveux densifie les zones dégarnies du cuir chevelu par la réimplantation de follicules toujours actifs.",
    image: "/images/greffe-des-cheveux.webp",
    imageAlt:
      "Consultation de restauration capillaire au cabinet",
    featured: true,
    practical: {
      duration: "3 à 8 heures selon le nombre de greffons",
      anesthesia: "Anesthésie locale",
      setting: "Bloc opératoire, ambulatoire",
      results:
        "Densité progressive visible à partir du 4e mois, complète entre 12 et 18 mois",
    },
    sections: [
      {
        id: "overview",
        title: "Présentation",
        paragraphs: [
          "La greffe de cheveux est une intervention de chirurgie de restauration qui consiste à implanter des follicules pileux prélevés dans une zone dense — la zone latérale ou postérieure du cuir chevelu — vers les zones dégarnies.",
          "La procédure repose sur un principe simple : les follicules prélevés dans une zone à potentiel de croissance conservent leurs caractéristiques dans leur nouvel emplacement. La densité obtenue est donc durable.",
        ],
      },
      {
        id: "intervention",
        title: "En quoi consiste l'intervention",
        paragraphs: [
          "La zone donneuse est rasée, les greffons sont prélevés un par un (technique FUE) ou par bande (FUT), puis implantés dans les zones receveuses par des micro-incitations. Les sites receveurs sont créés selon une densité et un angle naturels.",
        ],
        list: [
          "Prélèvement des greffons dans la zone donneuse",
          "Préparation de la zone receveur par micro-incisions",
          "Implantation des greffons selon un angle et une densité naturels",
          "Suivi photographique de la repousse sur 12 à 18 mois",
        ],
      },
      {
        id: "indications",
        title: "Indications",
        list: [
          "Calvitie androgénétique masculine ou féminine",
          "Recul de la ligne de cheveux chez l'homme",
          "Éclaircissement ou miniaturisation des cheveux au vertex",
          "Alopécie de traction ou post-traumatique",
          "Comblement d'une zone dépourvue après une chirurgie ou un traumatisme",
        ],
      },
      {
        id: "consultation",
        title: "La consultation",
        paragraphs: [
          "L'examen du cuir chevelu précise le diagnostic, la densité de la zone donneuse, la qualité des cheveux, le stade de l'alopécie et l'existence de pathologies dermatologiques associées.",
          "Le chirurgien établit un diagnostic et évalue le stade de Norwood chez l'homme et de Ludwig chez la femme, puis projette le résultat attendu et le nombre de greffons nécessaires.",
        ],
      },
      {
        id: "preparation",
        title: "Préparation et suites",
        list: [
          "Bilan dermatologique et recherche de facteurs contre-indicants",
          "Arrêt des traitements qui facilitent le saignement sur avis médical",
          "Coupe courte des cheveux avant l'intervention",
          "Planification du nombre de greffons et de la stratégie de répartition",
        ],
      },
      {
        id: "recovery",
        title: "Récupération",
        paragraphs: [
          "Les suites comportent une croûte sur les zones prélevées et implantées, un œdème du front et du cuir chevelu pendant quelques jours, et une sensibilité du cuir chevelu. Les croûtes tombent en une à deux semaines.",
          "Les cheveux implantés tombent puis repoussent à partir du troisième ou du quatrième mois. Le résultat se construit progressivement sur 12 à 18 mois.",
        ],
      },
      {
        id: "risks",
        title: "Risques et limites",
        paragraphs: [
          "Les risques comprennent l'infection, l'hématome, la nécrose des greffons, la perte de sensibilité de la zone donneuse, une cicatrice visible en cas de technique par bande et, surtout, une reprise insuffisante si la zone donneuse est épuisée.",
        ],
        list: [
          "Densité limitée par les réserves de la zone donneuse",
          "Perte de sensibilité du cuir chevelu occipital",
          "Aspect un peu en plateau dans les premiers mois avant repousse",
          "Résultats définitifs appréciés après 12 à 18 mois",
        ],
      },
    ],
    faqs: [
      {
        question: "Les cheveux implantés sont-ils définitifs ?",
        answer:
          "Oui. Les follicules prélevés dans la zone arrière du cuir chevelu conservent leur potentiel de croissance et repoussent de façon durable dans leur nouvel emplacement.",
      },
      {
        question: "La greffe est-elle douloureuse ?",
        answer:
          "La zone donneuse est anesthetiée ; la zone receveur, plus sensible, peut être légèrement inconfortable. Un antalgique et un traitement de la douleur sont prescrits pour la période post-opératoire.",
      },
      {
        question: "Combien de séances faut-il prévoir ?",
        answer:
          "Cela dépend du volume nécessaire et de la réserve de la zone donneuse. Une première séance dense est souvent suivie d'une séance complémentaire après un an, pour affiner la ligne frontale et la densité.",
      },
      {
        question: "Peut-on greffer sur une zone cicatricielle ?",
        answer:
          "Oui, mais le taux de survie des greffons y est plus faible. Une analyse du cuir chevelu est nécessaire pour évaluer la vascularisation de la zone.",
      },
    ],
    seo: {
      title: "Greffe de cheveux en Tunisie",
      description:
        "Greffe de cheveux : FUE et FUT, indications, repousse, récupération et risques. Chirurgien à Monastir, Dr Mehdi Ben Aicha.",
    },
  },
];

export default procedures;
