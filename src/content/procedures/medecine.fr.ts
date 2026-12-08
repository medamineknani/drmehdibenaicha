import type { Procedure } from "./types";

export const procedures: Procedure[] = [
  {
    slug: "toxine-botulique",
    category: "medecine-esthetique",
    title: "Toxine botulique A (Botox)",
    excerpt:
      "La toxine botulique détend les muscles responsables des rides d'expression, pour un visage reposé et naturel.",
    image: "/images/toxine-botulique.webp",
    imageAlt:
      "Geste de médecine esthétique au cabinet",
    featured: true,
    practical: {
      duration: "15 à 30 minutes",
      anesthesia: "Crème anesthésiante ou glace, sans anesthésie générale",
      setting: "Cabinet, sans hospitalisation",
      results:
        "Effet visible en 3 à 7 jours, durée de 4 à 6 mois",
    },
    sections: [
      {
        id: "overview",
        title: "Présentation",
        paragraphs: [
          "La toxine botulique A est une protéine qui bloque temporairement le signal nerveux envoyé aux muscles. Injectée de façon ciblée, elle détend les muscles hyperactifs responsables des rides d'expression du front, des rides du lion et des « pattes d'oie ».",
          "L'objectif n'est jamais l'immobilité du visage mais la disparition de la contraction permanente qui creuse les rides. Conserver un léger degré de mobilité expressionnelle préserve la naturalité du regard.",
        ],
      },
      {
        id: "intervention",
        title: "En quoi consiste l'intervention",
        paragraphs: [
          "Les points d'injection sont déterminés par l'analyse de la contraction musculaire du visage, au repos et lors de l'expression. Le produit est injecté en micro-doses dans les muscles concernés.",
          "La technique d'injection doit être précise et le respect de l'anatomie est déterminant : un dosage excessif peut provoquer un aspect figé ou une ptose de la paupière.",
        ],
        list: [
          "Analyse de la contraction musculaire et marquage des points d'injection",
          "Injection de micro-doses de toxine botulique de type A",
          "Massage du site pour une répartition homogène",
          "Contrôle et retouche éventuelle à deux semaines",
        ],
      },
      {
        id: "indications",
        title: "Indications",
        list: [
          "Rides du front et rides du lion (glabelle)",
          "Rides fines des « pattes d'oie » autour des yeux",
          "Rides d'expression naso-géniennes marquées",
          "Dents serrées et bruxisme (indication spécifique)",
          "Hyperhidrose axillaire ou palmaire",
          "Migraine chronique (indication spécialisée)",
        ],
      },
      {
        id: "consultation",
        title: "La consultation",
        paragraphs: [
          "La consultation permet d'évaluer la force musculaire, de définir ce qui peut être amélioré sans figer l'expression et de rechercher les contre-indications (mouvements anormaux de la paupière, certaines maladies neuromusculares, grossesse).",
          "Le produit, son dosage et la fréquence de traitement sont expliqués, ainsi que l'importance du suivi : une retouche à quinze jours permet d'ajuster le résultat.",
        ],
      },
      {
        id: "preparation",
        title: "Préparation et suites",
        list: [
          "Éviter de masser la zone pendant 4 à 6 heures",
          "Ne pas s'allonger ni faire d'effort intense le jour même",
          "Pas de maquillage ni de soin agressif pendant 24 heures",
          "Signaler toute prise d'anticoagulant",
        ],
      },
      {
        id: "recovery",
        title: "Récupération",
        paragraphs: [
          "La reprise des activités est immédiate. De légers rougeurs ou de petits œdèmes au niveau des points d'injection peuvent persister quelques heures.",
          "L'effet s'installe progressivement entre le 3e et le 7e jour, atteint son maximum vers le 15e jour et se maintient en moyenne quatre à six mois.",
        ],
      },
      {
        id: "risks",
        title: "Risques et limites",
        paragraphs: [
          "Les effets secondaires habituels sont bénins : rougeur, œdème, ecchymoses rares, douleur légère au point d'injection, céphalées transitoires. Les complications sérieuses sont rares : ptose de la paupière, diplopie, asymétrie de l'expression, diffusion du produit en dehors du muscle visé.",
          "L'effet s'estompe progressivement : des séances de maintien sont nécessaires pour conserver le résultat.",
        ],
        list: [
          "Ptose palpébrale transitoire en cas de dosage excessif ou de diffusion",
          "Asymétrie temporaire de l'expression",
          "Effet progressif : un maintien est nécessaire tous les 4 à 6 mois",
          "Contre-indication absolue pendant la grossesse et l'allaitement",
        ],
      },
    ],
    faqs: [
      {
        question: "L'effet est-il immédiat ?",
        answer:
          "Non. L'effet apparaît entre le 3e et le 7e jour et atteint son maximum vers le 15e jour. Un contrôle est systématiquement proposé à ce moment-là pour ajuster le dosage si nécessaire.",
      },
      {
        question: "Mon visage va-t-il rester figé ?",
        answer:
          "Non, si le dosage et les points d'injection sont correctement choisis. L'objectif est de supprimer la contraction excessive qui creuse les rides, tout en conservant l'expression et la mimique du visage.",
      },
      {
        question: "Combien de temps dure le résultat ?",
        answer:
          "En moyenne quatre à six mois. Passé ce délai, les contractions reprennent progressivement et la ride réapparaît. Des séances de maintien espacées permettent de stabiliser le résultat.",
      },
      {
        question: "Y a-t-il des effets secondaires ?",
        answer:
          "Les plus fréquents sont le rougeur, un léger gonflement et parfois une ecchymose au point d'injection, qui disparaissent en quelques heures. Les complications sérieuses sont rares et réversibles.",
      },
    ],
    seo: {
      title: "Toxine botulique à Monastir",
      description:
        "Injection de toxine botulique A (Botox) : rides d'expression, dosage, technique, durée de l'effet et précautions. Dr Mehdi Ben Aicha, Monastir.",
    },
  },
  {
    slug: "fillers-acide-hyaluronique",
    category: "medecine-esthetique",
    title: "Fillers et injections d'acide hyaluronique",
    excerpt:
      "Les fillers restaurent les volumes du visage et l'hydratation de la peau, avec un résultat mesurable et réversible.",
    image: "/images/fillers-acide-hyaluronique.webp",
    imageAlt:
      "Injection d'acide hyaluronique en médecine esthétique",
    featured: true,
    practical: {
      duration: "20 à 45 minutes",
      anesthesia: "Crème anesthésiante, ou anesthésie locale",
      setting: "Cabinet, sans hospitalisation",
      results:
        "Effet immédiat, durée de 6 à 18 mois selon le produit et la zone",
    },
    sections: [
      {
        id: "overview",
        title: "Présentation",
        paragraphs: [
          "Les produits de comblement à base d'acide hyaluronique sont des gels injectables qui restaurent les volumes perdus du visage : creux des joues, affinement des lèvres, rides naso-géniennes, transparence de la peau.",
          "L'acide hyaluronique est une molécule naturellement présente dans l'organisme : son intérêt est sa biocompatibilité et son caractère réversible, puisque son effet disparaît progressivement.",
        ],
      },
      {
        id: "intervention",
        title: "En quoi consiste l'intervention",
        paragraphs: [
          "Le produit le mieux adapté à la zone est choisi : un produit très fluide pour les rides superficielles, un produit plus volumineux pour les comblements profonds. L'injection se fait par aiguille ou par canule selon la zone.",
          "L'analyse du visage au repos et lors de l'expression guide le volume injecté : l'objectif est de restaurer une proportion naturelle, pas de gonfler.",
        ],
        list: [
          "Choix du produit selon la profondeur et la zone traitée",
          "Injection par aiguille ou canule, en couches successives",
          "Modélage et massage de la zone pour une répartition homogène",
          "Contrôle et retouche éventuelle à deux semaines",
        ],
      },
      {
        id: "indications",
        title: "Indications",
        list: [
          "Creux des joues lié à l'âge ou à la perte de poids",
          "Amincissement des lèvres et rides péri-buccales",
          "Rides naso-géniennes marquées",
          "Menton reculé, non harmonieux avec le profil",
          "Pommettes insuffisantes",
          "Hydratation et éclat de la peau",
        ],
      },
      {
        id: "consultation",
        title: "La consultation",
        paragraphs: [
          "L'analyse morphologique est essentielle : elle permet de déterminer les volumes à restaurer, de prédire la réaction et d'écarter les zones à risque, notamment les artères.",
          "Le chirurgien explique la nature réversible du produit, la durée variable de l'effet, les précautions et la nécessité d'un contrôle après l'injection.",
        ],
      },
      {
        id: "preparation",
        title: "Préparation et suites",
        list: [
          "Éviter l'aspirine et les anti-inflammatoires la veille si possible",
          "Ne pas masser la zone pendant 48 heures",
          "Pas de soin du visage ou de sport intense pendant 24 heures",
          "Photographies de référence pour suivre l'évolution",
        ],
      },
      {
        id: "recovery",
        title: "Récupération",
        paragraphs: [
          "La reprise des activités est immédiate. Des rougeurs, un léger gonflement et parfois des ecchymoses peuvent survenir et se résorbent en quelques heures à quelques jours.",
          "L'effet est visible immédiatement, puis se stabilise sur deux à trois semaines. Un contrôle est proposé à ce terme.",
        ],
      },
      {
        id: "risks",
        title: "Risques et limites",
        paragraphs: [
          "Les effets secondaires les plus fréquents sont le rougeur, l'œdème, la douleur passagère et des ecchymoses. Plus rarement, on observe des nodules inflammatoires ou des granulomes.",
          "Le risque le plus grave, bien que exceptionnel, est l'injection intravasculaire avec occlusion artérielle, qui nécessite une prise en charge urgente. Le respect strict de l'anatomie et l'utilisation de produits de traçabilité en limitent le risque.",
        ],
        list: [
          "Effet progressif : un entretien est nécessaire tous les 6 à 12 mois",
          "Nodules inflammatoires en cas de réaction retardée",
          "Irritations ou rougeurs temporaires",
          "Contre-indication en cas d'antécédent d'hypersensibilité",
        ],
      },
    ],
    faqs: [
      {
        question: "Le résultat est-il naturel ?",
        answer:
          "Oui, lorsque le volume est choisi avec prudence. Une injection excessive peut au contraire donner un aspect gonflé et artificial. Le jugement du praticien et le contrôle à quinze jours permettent de corriger cet excès.",
      },
      {
        question: "L'effet est-il réversible ?",
        answer:
          "Oui. L'acide hyaluronique est progressivement dégradé par l'organisme. Un produit de type hyaluronidase peut être utilisé pour corriger une surcorrection, ce qui constitue un avantage important.",
      },
      {
        question: "Peut-on combiner les fillers et la toxine botulique ?",
        answer:
          "Oui, et c'est une association fréquente : la toxine détend le muscle qui creuse la ride, le filler comble le creux. Les deux gestes sont planifiés dans la même séance.",
      },
      {
        question: "Combien de temps dure le résultat ?",
        answer:
          "De six à dix-huit mois selon le produit, la zone traitée et votre métabolisme. Les zones très mobiles, comme les lèvres, se résorbent plus vite.",
      },
    ],
    seo: {
      title: "Fillers et acide hyaluronique à Monastir",
      description:
        "Injection d'acide hyaluronique : comblement des volumes du visage, technique, durée de l'effet et risques. Médecine esthétique à Monastir.",
    },
  },
  {
    slug: "prp",
    category: "medecine-esthetique",
    title: "PRP (plasma riche en plaquettes)",
    excerpt:
      "Le PRP utilise les plaquettes du patient pour stimuler la réparation des tissus : visage, cuir chevelu, articulations.",
    image: "/images/prp.webp",
    imageAlt:
      "Préparation d'un traitement de médecine esthétique par plasma riche en plaquettes",
    featured: false,
    practical: {
      duration: "45 à 60 minutes",
      anesthesia: "Crème anesthésiante ou anesthésie locale légère",
      setting: "Cabinet, sans hospitalisation",
      results:
        "Amélioration progressive de la qualité de la peau sur 3 à 6 mois",
    },
    sections: [
      {
        id: "overview",
        title: "Présentation",
        paragraphs: [
          "Le PRP (plasma riche en plaquettes) est une technique de médecine régénérative qui utilise le plasma du patient, concentré en plaquettes et en facteurs de croissance. Il est appliqué par injection ou par micro-aiguillage.",
          "En esthétique, il vise à améliorer la qualité de la peau — fermeté, éclat, aspect des pores — du visage et du cuir chevelu. Son utilisation dans d'autres indications, comme la traumatologie ou l'arthrose, relève d'un cadre distinct.",
        ],
      },
      {
        id: "intervention",
        title: "En quoi consiste l'intervention",
        paragraphs: [
          "Un prélèvement de sang veineux est effectué, puis centrifugé afin d'isoler le plasma riche en plaquettes. Celui-ci est ensuite injecté ou appliqué par micro-aiguillage selon l'indication.",
        ],
        list: [
          "Prélèvement sanguin et centrifugation",
          "Activation du plasma et séparation des couches",
          "Injection intradermique ou micro-aiguillage de la zone traitée",
          "Protocole de séances espacées selon l'indication",
        ],
      },
      {
        id: "indications",
        title: "Indications",
        list: [
          "Perte de fermeté et de qualité de la peau du visage",
          "Aspect terne, teint gris et pores visibles",
          "Amélioration de la texture cutanée et de la cicatrisation",
          "Support de la repousse capillaire en complément d'une greffe",
          "Imperfections superficielles du teint",
        ],
      },
      {
        id: "consultation",
        title: "La consultation",
        paragraphs: [
          "La consultation vérifie l'absence de contre-indications (anomalie de l'hémostase, certaines pathologies du sang, fièvre, grossesse) et détermine le nombre de séances.",
          "Il s'agit d'un traitement d'efficacité progressive : le résultat se construit sur plusieurs mois, et les progrès doivent être évalués sur le long terme.",
        ],
      },
      {
        id: "preparation",
        title: "Préparation et suites",
        list: [
          "Bonne hydratation la veille de la séance",
          "Arrêt de l'aspirine et des anti-inflammatoires sur avis médical",
          "Éviter l'alcool et le sport intensif 24 heures avant",
          "Crème solaire SPF 50 dans les jours qui suivent",
        ],
      },
      {
        id: "recovery",
        title: "Récupération",
        paragraphs: [
          "Les suites sont simples : rougeur, œdème léger, parfois de petits points de sang sur la zone traitée. La reprise des activités est possible le jour même.",
          "Une à trois séances espacées de quatre à six semaines sont généralement nécessaires, puis un entretien périodique.",
        ],
      },
      {
        id: "risks",
        title: "Risques et limites",
        paragraphs: [
          "Le PRP utilise le sang du patient : le risque infectieux est très faible. Les effets secondaires usuels sont le rougeur, l'œdème, la douleur légère et de rares ecchymoses.",
          "Les limites tiennent surtout à la variabilité de la réponse : certaines personnes réagissent peu. Le PRP ne remplace pas un lifting et ne traite pas un excès de peau.",
        ],
        list: [
          "Réponse variable d'un patient à l'autre",
          "Ecchymoses et œdème modéré au niveau des points d'injection",
          "Rare réaction allergique aux constituants du tube de prélèvement",
          "Résultats progressifs nécessitant plusieurs séances",
        ],
      },
    ],
    faqs: [
      {
        question: "Le PRP a-t-il des effets secondaires ?",
        answer:
          "Les effets secondaires sont minimes : rougeur, léger gonflement et parfois de petits points de sang au niveau des ponctions. Comme le produit provient du patient, le risque de réaction allergique est très faible.",
      },
      {
        question: "Combien de séances faut-il prévoir ?",
        answer:
          "En général, une à trois séances espacées de quatre à six semaines, selon l'état de la peau et l'objectif fixé. Un rythme d'entretien peut ensuite être discuté.",
      },
      {
        question: "Le PRP est-il douloureux ?",
        answer:
          "La ponction du poignet est comparable à une prise de sang. L'application sur le visage par micro-aiguillage ou par injection est modérément sensible ; une crème anesthésiante est systématiquement proposée.",
      },
      {
        question: "Le PRP peut-il remplacer une intervention chirurgicale ?",
        answer:
          "Non. Le PRP améliore la qualité des tissus mais ne repositionne ni ne retire les tissus en excès. Il est souvent utilisé en complément d'une chirurgie ou d'un traitement de médecine esthétique.",
      },
    ],
    seo: {
      title: "PRP et plasma riche en plaquettes à Monastir",
      description:
        "Traitement PRP : indications en esthétique, déroulement de la séance, nombre de séances et limites. Dr Mehdi Ben Aicha, Monastir.",
    },
  },
  {
    slug: "mesotherapie",
    category: "medecine-esthetique",
    title: "Mésothérapie",
    excerpt:
      "La mésothérapie injecte des substances actives en couche superficielle pour hydrater et raviver l'épiderme.",
    image: "/images/mesotherapie.webp",
    imageAlt:
      "Séance de mésothérapie en cabinet de médecine esthétique",
    featured: false,
    practical: {
      duration: "30 à 45 minutes",
      anesthesia: "Crème anesthésiante",
      setting: "Cabinet, sans hospitalisation",
      results:
        "Éclat et hydratation visibles dès la 2e ou 3e séance",
    },
    sections: [
      {
        id: "overview",
        title: "Présentation",
        paragraphs: [
          "La mésothérapie est une technique d'injection cutanée superficielle qui consiste à déposer de micro-quantités de substances actives (acide hyaluronique, vitamines, actifs anti-oxydants) dans le derme superficiel.",
          "Elle est principalement indiquée pour l'hydratation, l'éclat du teint et la préparation superficielle de la peau. Son efficacité dépend de la qualité des produits utilisés et de la régularité du traitement.",
        ],
      },
      {
        id: "intervention",
        title: "En quoi consiste l'intervention",
        paragraphs: [
          "La peau est nettoyée, puis des micro-injections sont réalisées à l'aide d'un injecteur automatique, en quadrillage régulier ou en traçant des lignes.",
          "Un masque apaisant et une protection solaire sont généralement appliqués dans les suites immédiates.",
        ],
        list: [
          "Diagnostic de peau et choix du cocktail d'actifs",
          "Micro-injections en quadrillage ou en traçant",
          "Masque apaisant et hydratation après la séance",
          "Protocole de séances espacées puis entretien",
        ],
      },
      {
        id: "indications",
        title: "Indications",
        list: [
          "Peau terne, déshydratée et dévitalisée",
          "Perte d'éclat liée au vieillissement ou à l'exposition solaire",
          "Aspect des pores et grain de peau",
          "Préparation de la peau avant d'autres traitements",
          "Soin d'appoint entre deux séances de médecine esthétique",
        ],
      },
      {
        id: "consultation",
        title: "La consultation",
        paragraphs: [
          "L'analyse de la peau — type, hydratation, sensibilité, exposition solaire — conditionne le choix des actifs et la fréquence des séances.",
          "Le praticien explique ce que la mésothérapie peut apporter, ce qu'elle ne peut pas faire, et l'intérêt de l'associer à d'autres soins.",
        ],
      },
      {
        id: "preparation",
        title: "Préparation et suites",
        list: [
          "Arrêt de l'aspirine et des anti-inflammatoires la veille",
          "Éviter le maquillage et les soins agressifs pendant 24 heures",
          "Protection solaire SPF 50 dans les jours qui suivent",
          "Alcool et sport évités pendant 24 heures",
        ],
      },
      {
        id: "recovery",
        title: "Récupération",
        paragraphs: [
          "La séance est courte et la reprise des activités immédiate. Des rougeurs, un léger gonflement et de petits points de sang peuvent persister quelques heures.",
          "Une série de trois à six séances espacées de trois à quatre semaines est habituellement recommandée, suivie d'un entretien.",
        ],
      },
      {
        id: "risks",
        title: "Risques et limites",
        paragraphs: [
          "Les risques sont faibles : rougeur, œdème, ecchymoses rares, sensibilité locale. Des réactions allergiques aux produits injectés sont possibles et doivent être signalées immédiatement.",
          "La mésothérapie ne remplace pas les actes de chirurgie esthétique ni ne traite le relâchement cutané.",
        ],
        list: [
          "Réactions allergiques aux actifs utilisés",
          "Effet limité sur le relâchement et la perte de volume",
          "Nécessité d'un traitement d'entretien",
          "Résultats variables selon le type de peau",
        ],
      },
    ],
    faqs: [
      {
        question: "La mésothérapie fait-elle mal ?",
        answer:
          "Les micro-injections sont sensibles mais supportables. Une crème anesthésiante est appliquée avant la séance. Les rougeurs et un léger gonflement disparaissent généralement en quelques heures.",
      },
      {
        question: "Combien de séances pour voir un résultat ?",
        answer:
          "L'éclat et l'hydratation s améliorent généralement à partir de la deuxième ou troisième séance. Une cure de trois à six séances est habituellement recommandée pour un résultat durable.",
      },
      {
        question: "Peut-on associer mésothérapie et PRP ?",
        answer:
          "Oui, l'association est fréquente : le PRP agit en profondeur sur la qualité des tissus, la mésothérapie hydrate et ravive le teint. Le protocole est adapté lors de la consultation.",
      },
      {
        question: "Les résultats sont-ils durables ?",
        answer:
          "Ils se maintiennent si le rythme d'entretien est respecté et si la protection solaire est assurée. Sans entretien, l'effet s'estompe en quelques mois.",
      },
    ],
    seo: {
      title: "Mésothérapie à Monastir",
      description:
        "Mésothérapie : principe, actifs utilisés, nombre de séances, indications et limites. Médecine esthétique à Monastir, Dr Mehdi Ben Aicha.",
    },
  },
  {
    slug: "lipofilling-regeneratif",
    category: "medecine-esthetique",
    title: "Lipofilling régénératif",
    excerpt:
      "Version régénératrice du lipofilling : la graisse du patient est traitée puis appliquée en couche fine pour revitaliser la peau.",
    image: "/images/lipofilling-regeneratif.webp",
    imageAlt:
      "Traitement régénératif de la peau du visage",
    featured: false,
    practical: {
      duration: "1 à 2 heures",
      anesthesia: "Anesthésie locale avec sédation",
      setting: "Bloc opératoire, ambulatoire",
      results:
        "Amélioration de la qualité de la peau sur 3 à 6 mois",
    },
    sections: [
      {
        id: "overview",
        title: "Présentation",
        paragraphs: [
          "Le lipofilling régénératif reprend le principe du lipofilling — prélever la graisse du patient — mais dans une logique de soin de la peau plutôt que de comblement. La graisse est dégraissée, broyée ou mixée puis appliquée en très fine couche.",
          "L'objectif est d'améliorer la qualité des tissus : fermeté, texture, éclat, et l'aspect de certaines cicatrices. Il s'agit d'une approche de médecine régénérative dont les résultats se construisent progressivement.",
        ],
      },
      {
        id: "intervention",
        title: "En quoi consiste l'intervention",
        paragraphs: [
          "La graisse est prélevée par aspiration douce, puis préparée selon la technique retenue. Elle est appliquée par micro-injections très superficielles.",
        ],
        list: [
          "Prélèvement et préparation de la graisse du patient",
          "Application en couche fine sur la zone traitée",
          "Massage et modelage pour une répartition homogène",
          "Protocole de séances espacées selon la réponse",
        ],
      },
      {
        id: "indications",
        title: "Indications",
        list: [
          "Peau fine, atone ou altérée par le vieillissement",
          "Aspect de cicatrices superficielles",
          "Amélioration de la qualité du teint et de la texture",
          "Récupération après un acte de chirurgie esthétique",
          "Complément d'un lipofilling de comblement",
        ],
      },
      {
        id: "consultation",
        title: "La consultation",
        paragraphs: [
          "La consultation précise les zones à traiter, la qualité de la peau et le nombre de séances nécessaire. Le praticien rappelle que cette approche agit sur la qualité des tissus et non sur leur position.",
        ],
      },
      {
        id: "preparation",
        title: "Préparation et suites",
        list: [
          "Bilan pré-opératoire et consultation d'anesthésie",
          "Arrêt de l'aspirine et des anticoagulants sur avis médical",
          "Arrêt du tabac pour optimiser la qualité de la peau",
          "Port d'une contention après l'intervention",
        ],
      },
      {
        id: "recovery",
        title: "Récupération",
        paragraphs: [
          "Les suites comportent des rougeurs, un gonflement modéré et de possibles ecchymoses pendant quelques jours. La reprise du travail est possible rapidement.",
          "L'amélioration de la qualité de la peau s'observe à partir du deuxième ou troisième mois et se poursuit pendant plusieurs mois.",
        ],
      },
      {
        id: "risks",
        title: "Risques et limites",
        paragraphs: [
          "Les risques sont ceux d'un geste d'aspiration et d'injection : hématome, infection, douleur, ecchymoses. Une résorption progressive est la règle.",
          "Les limites tiennent à la variabilité de la réponse biologique : certaines peaux répondent mieux que d'autres. Une série de séances est généralement nécessaire.",
        ],
        list: [
          "Réponse variable selon le terrain cutané",
          "Résorption progressive des produits injectés",
          "Sensibilité locale et rougeurs transitoires",
          "Nécessité de plusieurs séances pour un résultat net",
        ],
      },
    ],
    faqs: [
      {
        question: "Quelle différence avec le lipofilling de comblement ?",
        answer:
          "Le lipofilling de comblement vise à restaurer un volume : la graisse est injectée en quantité suffisante pour modifier le relief. Le lipofilling régénératif vise la qualité de la peau : la graisse est appliquée en couche très fine et en quantité réduite.",
      },
      {
        question: "Les résultats sont-ils visibles rapidement ?",
        answer:
          "L'amélioration de l'éclat et de la texture apparaît généralement à partir du deuxième ou troisième mois. Le résultat continue d'évoluer pendant plusieurs mois.",
      },
      {
        question: "Combien de séances faut-il prévoir ?",
        answer:
          "Un protocole de trois à quatre séances espacées de six à huit semaines est fréquemment proposé, en fonction de l'état initial de la peau.",
      },
      {
        question: "Y a-t-il un risque de rejet ?",
        answer:
          "Non, le produit est issu du patient lui-même. Les complications habituelles sont locales et transitoires : rougeur, gonflement, ecchymoses.",
      },
    ],
    seo: {
      title: "Lipofilling régénératif à Monastir",
      description:
        "Lipofilling régénératif : préparation de la graisse autologue pour améliorer la qualité de la peau. Dr Mehdi Ben Aicha, Monastir.",
    },
  },
  {
    slug: "peelings-medicaux",
    category: "medecine-esthetique",
    title: "Peelings médicaux",
    excerpt:
      "Les peelings médicaux renouvelent l'épiderme en profondeur contrôlée pour traiter teint, texture et imperfections.",
    image: "/images/peelings-medicaux.webp",
    imageAlt:
      "Soin de peeling médical en cabinet d'esthétique",
    featured: false,
    practical: {
      duration: "30 à 45 minutes",
      anesthesia: "Aucune, ou anesthésie de surface",
      setting: "Cabinet, sans hospitalisation",
      results:
        "Peau renouvelée et éclatante en 7 à 14 jours",
    },
    sections: [
      {
        id: "overview",
        title: "Présentation",
        paragraphs: [
          "Un peeling médical est une application contrôlée d'un acide ou d'une combinaison d'acides sur la peau afin de provoquer une exfoliation et une régénération. Il se distingue du peeling cosmétique par sa profondeur d'action et son cadre médical.",
          "Selon l'agent utilisé, il peut être très superficiel (glycolique, lactique), superficiel (acide salicylique, Jessner) ou médian. Le choix dépend de la peau, de l'objectif et de la période de l'année.",
        ],
      },
      {
        id: "intervention",
        title: "En quoi consiste l'intervention",
        paragraphs: [
          "La peau est démaquillée et nettoyée, puis l'acide est appliqué de façon contrôlée. La durée d'exposition est minutieusement surveillée, et le produit est neutralisé ou retiré selon le protocole.",
          "Un traitement dermo-cosmétique de soutien est prescrit pour la phase de récupération.",
        ],
        list: [
          "Diagnostic de peau et choix de la profondeur du peeling",
          "Application contrôlée de l'acide et surveillance du temps d'exposition",
          "Neutralisation ou retrait du produit selon le protocole",
          "Prescription de soins de récupération et de protection solaire",
        ],
      },
      {
        id: "indications",
        title: "Indications",
        list: [
          "Teint terne, peau sale et irrégulière",
          "Acné, comédons et marques post-inflammatoires",
          "Pigmentations superficielles et taches solaires",
          "Rides fines et grain de peau irrégulier",
          "Kératose pilaris et rugosités de la peau",
        ],
      },
      {
        id: "consultation",
        title: "La consultation",
        paragraphs: [
          "L'analyse de la peau (type, phototype, sensibilité, exposition solaire) est déterminante. Certains types de peau, notamment foncées, nécessitent des précautions particulières.",
          "Le praticien explique la profondeur du peeling, la durée de récupération, le protocole de soins et l'importance de la protection solaire.",
        ],
      },
      {
        id: "preparation",
        title: "Préparation et suites",
        list: [
          "Arrêt des rétinoïdes et des actifs irritants 5 à 7 jours avant",
          "Protection solaire SPF 50 dans les semaines qui précèdent et suivent",
          "Pas de cire ni d'épilation dans la zone traitée",
          "Éviter le soleil et les cabines de bronzage",
        ],
      },
      {
        id: "recovery",
        title: "Récupération",
        paragraphs: [
          "La peau rougit et devient inconfortable pendant les premières heures, puis peluche pendant trois à sept jours. Les peelings les plus profonds peuvent provoquer un suintement pendant quelques jours.",
          "Le teint s'améliore à partir du 7e jour et l'éclat est net entre le 10e et le 14e jour. Une série de séances espacées de trois à quatre semaines est souvent recommandée.",
        ],
      },
      {
        id: "risks",
        title: "Risques et limites",
        paragraphs: [
          "Les risques comprennent la brûlure chimique en cas de mauvais dosage, l'infection, la cicatrisation anormale, l'hyperpigmentation ou l'hypopigmentation, plus fréquentes sur les peaux foncées.",
          "Un peeling ne doit jamais être réalisé sans diagnostic de peau : l'usage excessif ou sur une peau non préparée expose à des complications. Le soleil juste après un peeling est la principale cause de taches.",
        ],
        list: [
          "Hyperpigmentation réactionnelle, notamment sur peau mate",
          "Cicatrisation prolongée et risque d'infection",
          "Contre-indication pendant la grossesse pour certains acides",
          "Résultat progressif nécessitant plusieurs séances",
        ],
      },
    ],
    faqs: [
      {
        question: "Un peeling fait-il mal ?",
        answer:
          "Une sensation de brûlure et de chaleur est ressentie pendant l'application. Elle est modérée et maîtrisée par le protocole. La peau reste sensible pendant les heures qui suivent.",
      },
      {
        question: "Peut-on faire un peeling en été ?",
        answer:
          "Il est déconseillé d'exposer la zone au soleil après un peeling. Les peelings très superficiels peuvent être réalisés, mais une protection solaire rigoureuse est indispensable pendant plusieurs mois.",
      },
      {
        question: "Combien de séances faut-il prévoir ?",
        answer:
          "En général, trois à six séances espacées de trois à quatre semaines, selon l'indication. La amélioration est progressive et s'apprécie sur l'ensemble de la série.",
      },
      {
        question: "Les taches réapparaissent-elles ?",
        answer:
          "Le risque de récidive existe si la protection solaire n'est pas rigoureuse. Le peeling stimule le renouvellement de la peau : une exposition quotidienne au soleil annule une grande partie du bénéfice obtenu.",
      },
    ],
    seo: {
      title: "Peelings médicaux à Monastir",
      description:
        "Peelings médicaux : profondeurs, indications, récupération et précautions solaires. Médecine esthétique à Monastir, Dr Mehdi Ben Aicha.",
    },
  },
];

export default procedures;
