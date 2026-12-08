import type { Localized } from "@/i18n";

export type SpecialtySlug =
  | "chirurgie-esthetique"
  | "medecine-esthetique"
  | "chirurgie-dermatologique"
  | "chirurgie-reconstructrice"
  | "chirurgie-orthognatique"
  | "chirurgie-traumatologique";

export type Specialty = {
  slug: SpecialtySlug;
  name: Localized;
  /** One-line summary used on cards. */
  shortDescription: Localized;
  /** Longer editorial paragraph used on the specialty page. */
  description: Localized;
  /** Key points of the specialty. */
  highlights: Localized[];
  image: string;
  imageAlt: Localized;
  /** Accent colour used for the specialty identity. */
  accent: string;
  /** Lucide icon key rendered by the icon registry. */
  icon:
    | "sparkles"
    | "syringe"
    | "microscope"
    | "layers"
    | "bone"
    | "bone-fracture";
  order: number;
};

export const specialties: Specialty[] = [
  {
    slug: "chirurgie-esthetique",
    name: {
      fr: "Chirurgie esthétique",
      ar: "الجراحة التجميلية",
      en: "Aesthetic surgery",
    },
    shortDescription: {
      fr: "Lifting, rhinoplastie, chirurgie mammaire et silhouette.",
      ar: "شدّ الوجوه وتجميل الأنف وجراحة الثدي والقوام.",
      en: "Facelift, rhinoplasty, breast surgery and body contouring.",
    },
    description: {
      fr: "La chirurgie esthétique agit sur les formes du visage et de la silhouette par des gestes précis, planifiés en fonction de l'anatomie et non d'un modèle unique. Lifting cervico-facial, rhinoplastie, blépharoplastie, otoplastie, lifting mammaire, abdominoplastie, liposuccion : chaque intervention répond à une indication précise, discutée en consultation et suivie dans la durée.",
      ar: "تعمل الجراحة التجميلية على أشكال الوجه والقوام عبر تدخّلات دقيقة، مُخطَّطة على أساس التشريح لا على أساس نموذج واحد. شدّ الرقبة والوجه (Lifting cervico-facial)، تجميل الأنف، شدّ الجفون، تجميل الأذنين، شدّ الثدي، شدّ البطن، شفط الدهون: كل تدخّل يجيب على دواعي محدّدة، تُناقش في الاستشارة وتُتابَع على مدى فترة طويلة.",
      en: "Aesthetic surgery acts on the shapes of the face and the contours of the body through precise gestures, planned according to anatomy rather than a single template. Cervico-facial facelift, rhinoplasty, blepharoplasty, otoplasty, breast lift, abdominoplasty, liposuction: each procedure answers a precise indication, discussed in consultation and followed over time.",
    },
    highlights: [
      {
        fr: "Planification anatomique avant toute incision",
        ar: "تخطيط تشريحي قبل أيّ شقّ",
        en: "Anatomical planning before any incision",
      },
      {
        fr: "Recherche d'un résultat naturel et proportionné",
        ar: "بحث عن نتيجة طبيعية ومتناسبة",
        en: "A natural, balanced result",
      },
      {
        fr: "Accompagnement et suivi post-opératoire",
        ar: "متابعة ومراقبة بعد العملية",
        en: "Support and post-operative follow-up",
      },
    ],
    image: "/images/specialite-chirurgie-esthetique.webp",
    imageAlt: {
      fr: "Étude de l'harmonie du visage en chirurgie esthétique",
      ar: "دراسة تناسق الوجه في الجراحة التجميلية",
      en: "Study of facial harmony in aesthetic surgery",
    },
    accent: "#252B70",
    icon: "sparkles",
    order: 1,
  },
  {
    slug: "medecine-esthetique",
    name: {
      fr: "Médecine esthétique",
      ar: "الطب التجميلي",
      en: "Aesthetic medicine",
    },
    shortDescription: {
      fr: "Injections, toxine botulique, PRP et soins du visage.",
      ar: "الحقن و البوتوكس والـ PRP والعناية بالوجه.",
      en: "Injectables, botulinum toxin, PRP and facial treatments.",
    },
    description: {
      fr: "La médecine esthétique propose des gestes moins invasifs que la chirurgie, adaptés aux signatures faciales précoces ou aux indications modérées. Toxine botulique, injections d'acide hyaluronique, plasma riche en plaquettes, mésothérapie et peelings médicaux : chaque technique est choisie selon l'objectif, l'état de la peau et l'historique du patient.",
      ar: "يقدّم الطب التجميلي تدخّلات أقلّ عنفًا من الجراحة، مناسبة للعلامات المبكّرة أو للاستطباعات المتوسّطة. التوكسين البوتوليني، حقن حمض الهيالورونيك، البلازما الغنية بالصفائح الدموية، الميزوثيرابي والتقشيرات الطبية: كلّ تقنية تُختار حسب الهدف وحالة البشرة وتاريخ المريض.",
      en: "Aesthetic medicine offers less invasive procedures than surgery, suited to early facial ageing or moderate indications. Botulinum toxin, hyaluronic acid injections, platelet-rich plasma, mesotherapy and medical peels: each technique is chosen according to the objective, the condition of the skin and the patient's history.",
    },
    highlights: [
      {
        fr: "Gestes ambulatoires avec reprise rapide",
        ar: "تدخّلات خارجية دون تعطيل كبير للنشاط",
        en: "Outpatient procedures with limited downtime",
      },
      {
        fr: "Résultats progressifs et modulables",
        ar: "نتائج تدريجيّة وقابلة للتعديل",
        en: "Progressive and adjustable results",
      },
      {
        fr: "Sécurité : produits injectables, anatomie et asepsie",
        ar: "السلامة: مواد حاقنة وتشريخ وتعقيم",
        en: "Safety: injectable products, anatomy and asepsis",
      },
    ],
    image: "/images/specialite-medecine-esthetique.webp",
    imageAlt: {
      fr: "Consultation de médecine esthétique au cabinet",
      ar: "استشارة طب تجميلي في العيادة",
      en: "Aesthetic medicine consultation at the practice",
    },
    accent: "#51BFA4",
    icon: "syringe",
    order: 2,
  },
  {
    slug: "chirurgie-dermatologique",
    name: {
      fr: "Chirurgie dermatologique",
      ar: "جراحة الأمراض الجلدية",
      en: "Dermatological surgery",
    },
    shortDescription: {
      fr: "Exérèse des lésions cutanées et chirurgie tumorale.",
      ar: "استئصال آفات الجلد والجراحة الورمية.",
      en: "Excision of skin lesions and tumour surgery.",
    },
    description: {
      fr: "La chirurgie dermatologique associe l'analyse d'une lésion cutanée, son exérèse et la reconstruction du site opéré. Naevi, kystes, lipomes, verruques, lésions suspectes : chaque indication repose sur un examen clinique rigoureux et, si nécessaire, une analyse anatomopathologique, qui conditionne la largeur de l'exérèse et la surveillance ultérieure.",
      ar: "تجمع جراحة الأمراض الجلدية بين تحليل آفة جلدية واستئصالها وإعادة بناء الموضع المُعالَج. الوحمات والكيستات والورمات الشحمية والثآليل والآفات المشبوهة: كلّ دواعي قائم على فحص سريري دقيق، وتحليل نسيجي عند الضرورة، يُحدّد اتّساع الاستئصال والمتابعة.",
      en: "Dermatological surgery combines the analysis of a skin lesion, its excision and the reconstruction of the operated site. Naevi, cysts, lipomas, warts, suspicious lesions: each indication is based on a rigorous clinical examination and, where needed, histopathological analysis, which determines the width of the excision and the subsequent surveillance.",
    },
    highlights: [
      {
        fr: "Diagnostic clinique et histologique",
        ar: "تشخيص سريري ونسيجي",
        en: "Clinical and histological diagnosis",
      },
      {
        fr: "Exérèse avec marge de sécurité adaptée",
        ar: "استئصال بهامش أمان مناسب",
        en: "Excision with an adapted safety margin",
      },
      {
        fr: "Reconstruction et surveillance à long terme",
        ar: "إعادة بناء ومتابعة طويلة الأمد",
        en: "Reconstruction and long-term surveillance",
      },
    ],
    image: "/images/specialite-chirurgie-dermatologique.webp",
    imageAlt: {
      fr: "Illustration de chirurgie dermatologique et reconstructrice",
      ar: "رسم توضيحي لجراحة الأمراض الجلدية والترميمية",
      en: "Illustration of dermatological and reconstructive surgery",
    },
    accent: "#C7A65A",
    icon: "microscope",
    order: 3,
  },
  {
    slug: "chirurgie-reconstructrice",
    name: {
      fr: "Chirurgie reconstructrice",
      ar: "الجراحة الترميمية",
      en: "Reconstructive surgery",
    },
    shortDescription: {
      fr: "Reconstruction après lésion, geste cicatriciel et reprise.",
      ar: "إعادة البناء بعد الإصابة ومعالجة الندبات.",
      en: "Reconstruction after injury, scar management and revision.",
    },
    description: {
      fr: "La chirurgie reconstructrice vise à restituer une forme et une fonction altérées par une lésion, une intervention ou un processus tumoral. Grâce à la microchirurgie, aux lambeaux et aux techniques de transfert de tissus, elle s'appuie sur la précision de l'analyse clinique et sur une planification rigoureuse des tissus.",
      ar: "تهدف الجراحة الترميمية إلى استعادة شكل ووظيفة تضرّرت بفِرْح أو تدخّل أو عملية ورمية. بالاعتماد على الجراحة المجهرية والرُّقَع وتقنيات نقل الأنسجة، تقوم على دقّة التحليل السريري وتخطيط دقيق للأنسجة.",
      en: "Reconstructive surgery aims to restore a shape and a function altered by an injury, an intervention or a tumoral process. Thanks to microsurgery, flaps and tissue transfer techniques, it relies on precise clinical analysis and rigorous tissue planning.",
    },
    highlights: [
      {
        fr: "Analyse du déficit fonctionnel et esthétique",
        ar: "تحليل النقص الوظيفي والجمالي",
        en: "Analysis of the functional and aesthetic deficit",
      },
      {
        fr: "Techniques de microchirurgie et lambeaux",
        ar: "تقنيات الجراحة المجهرية والرُّقَع",
        en: "Microsurgery and flap techniques",
      },
      {
        fr: "Reprise et correction des cicatrices",
        ar: "معالجة وتصحيح الندبات",
        en: "Scar revision and correction",
      },
    ],
    image: "/images/specialite-chirurgie-reconstructrice.webp",
    imageAlt: {
      fr: "Illustration de chirurgie reconstructrice cervico-faciale",
      ar: "رسم توضيحي للجراحة الترميمية لمنطقة الوجه والعنق",
      en: "Illustration of cervico-facial reconstructive surgery",
    },
    accent: "#51BFA4",
    icon: "layers",
    order: 4,
  },
  {
    slug: "chirurgie-orthognatique",
    name: {
      fr: "Chirurgie orthognatique",
      ar: "الجراحة التقويمية",
      en: "Orthognathic surgery",
    },
    shortDescription: {
      fr: "Ostéotomies des mâchoires et correction du menton.",
      ar: "قطع عظمي للفكين وتصحيح الذقن.",
      en: "Jaw osteotomies and chin correction.",
    },
    description: {
      fr: "La chirurgie orthognatique corrige les disharmonies squelettiques de la face : mâchoire supérieure, mâchoire inférieure, menton. Ostéotomie Le Fort I, ostéotomie bi-maxillaire, génioplastie : ces interventions s'intègrent à une prise en charge globale — orthodontique, dentaire, fonctionnelle — et reposent sur une analyse céphalométrique et une simulation pré-opératoire.",
      ar: "تصحّح الجراحة التقويمية اختلالات الهيكل العظمي في الوجه: الفكّ العلوي والفكّ السفلي والذقن. قطع Le Fort I، والقطع ثنائي الفكّ، وجنوبلاستيا: تندرج هذه التدخّلات ضمن معالجة شاملة — تقويمية وسنكية ووظيفية — وتقوم على تحليل قياسي ومحاكاة ما قبل العملية.",
      en: "Orthognathic surgery corrects skeletal disharmonies of the face: upper jaw, lower jaw and chin. Le Fort I osteotomy, bi-maxillary osteotomy, genioplasty: these interventions are part of a global approach — orthodontic, dental and functional — based on cephalometric analysis and pre-operative simulation.",
    },
    highlights: [
      {
        fr: "Analyse céphalométrique et simulation numérique",
        ar: "تحليل سيفالومتري ومحاكاة رقمية",
        en: "Cephalometric analysis and digital simulation",
      },
      {
        fr: "Coordination avec l'orthodontiste",
        ar: "تنسيق مع أخصائي التقويم",
        en: "Coordination with the orthodontist",
      },
      {
        fr: "Correction du fonctionnel : occlusion, respiration, mastication",
        ar: "تصحيح الوظيفة: الإطباق والتنفس والمضغ",
        en: "Functional correction: occlusion, breathing, chewing",
      },
    ],
    image: "/images/specialite-chirurgie-orthognatique.webp",
    imageAlt: {
      fr: "Illustration d'anatomie maxillo-faciale pour la chirurgie orthognatique",
      ar: "رسم تشريحي للوجه والفكين في الجراحة التقويمية",
      en: "Maxillofacial anatomy illustration for orthognathic surgery",
    },
    accent: "#252B70",
    icon: "bone",
    order: 5,
  },
  {
    slug: "chirurgie-traumatologique",
    name: {
      fr: "Chirurgie traumatologique et maxillo-faciale",
      ar: "جراحة الكسور والأورام الفكية الوجهية",
      en: "Trauma and maxillofacial surgery",
    },
    shortDescription: {
      fr: "Fractures, lésions traumatiques et tumeurs du visage.",
      ar: "الكسور وإصابات الوجه والأورام.",
      en: "Fractures, traumatic injuries and facial tumours.",
    },
    description: {
      fr: "La chirurgie traumatologique maxillo-faciale prend en charge les fractures du visage, des mâchoires et de l'orbite, ainsi que les lésions traumatiques complexes. S'ajoute la chirurgie tumorale maxillo-faciale : exérèse des tumeurs des tissus mous et de l'os, reconstruction et surveillance. Ces interventions, souvent urgentes, sont réalisées en équipe pluridisciplinaire.",
      ar: "تتولّى جراحة الكسور والأورام الفكية الوجهية كسور الوجه والفكين والمحجر، إضافةً إلى الإصابات الرضحية المعقّدة. ويشمل ذلك كذلك جراحة الأورام الفكية الوجهية: استئصال أورام الأنسجة الرخوة والعظم، وإعادة البناء والمتابعة. وتُنجَز هذه التدخّلات، التي تكون غالبًا عاجلة، بفريق متعدّد التخصّصات.",
      en: "Maxillofacial trauma surgery covers fractures of the face, the jaws and the orbit, as well as complex traumatic injuries. This includes maxillofacial tumour surgery: excision of soft-tissue and bone tumours, reconstruction and surveillance. These interventions, often urgent, are carried out by a multidisciplinary team.",
    },
    highlights: [
      {
        fr: "Prise en charge urgente des fractures",
        ar: "معالجة عاجلة للكسور",
        en: "Urgent management of fractures",
      },
      {
        fr: "Chirurgie tumorale et reconstruction",
        ar: "جراحة ورمية وإعادة بناء",
        en: "Tumour surgery and reconstruction",
      },
      {
        fr: "Collaboration pluridisciplinaire",
        ar: "تعاون متعدّد التخصّصات",
        en: "Multidisciplinary collaboration",
      },
    ],
    image: "/images/specialite-chirurgie-traumatologique.webp",
    imageAlt: {
      fr: "Bloc opératoire et environnement de chirurgie maxillo-faciale",
      ar: "غرفة العمليات وبيئة الجراحة الفكية الوجهية",
      en: "Operating room and maxillofacial surgery environment",
    },
    accent: "#30343B",
    icon: "bone-fracture",
    order: 6,
  },
];

export function getSpecialty(slug: string): Specialty | undefined {
  return specialties.find((s) => s.slug === slug);
}
