/**
 * =============================================================
 *  SINGLE SOURCE OF TRUTH — SITE CONFIGURATION
 * =============================================================
 *  Every piece of information about the practice lives here so
 *  that it can be edited without touching any component.
 *
 *  All information below comes from the official website
 *  (https://www.drbenaicha.com) and the practice's business card.
 *  Nothing has been invented: any value that still requires the
 *  doctor's confirmation is flagged with `pendingConfirmation`.
 * =============================================================
 */

export const siteConfig = {
  /** Absolute base URL — used for canonical URLs, sitemap and Open Graph. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.drbenaicha.com",

  doctor: {
    firstName: { fr: "Mehdi", ar: "مهدي", en: "Mehdi" },
    lastName: { fr: "Ben Aicha", ar: "بن عائشة", en: "Ben Aicha" },
    /** Full display name, already ordered for latin script. */
    fullName: { fr: "Dr Mehdi Ben Aicha", ar: "الدكتور مهدي بن عائشة", en: "Dr Mehdi Ben Aicha" },
    /** Short name used in the logo lock-up / footer. */
    shortName: { fr: "Dr M. Ben Aicha", ar: "د. م. بن عائشة", en: "Dr M. Ben Aicha" },
    /** Main professional title. */
    title: {
      fr: "Chirurgien esthétique",
      ar: "جراح تجميلي",
      en: "Aesthetic surgeon",
    },
    /** Secondary positioning line shown under the title. */
    subtitle: {
      fr: "Chirurgie maxillo-faciale et reconstructrice",
      ar: "جراحة الوجه والفكين والجراحة الترميمية",
      en: "Maxillofacial & reconstructive surgery",
    },
    /** Credentials taken verbatim from the official website. */
    credentials: {
      fr: "Ancien interne des Hôpitaux de Paris (Hôpital Saint-Louis et Pitié-Salpêtrière)",
      ar: "مقيم طبي سابق بمستشفيات باريس سانت لوي وبيتي سالبتريير",
      en: "Former intern at the Paris Saint-Louis and Pitié-Salpêtrière hospitals",
    },
  },

  contact: {
    email: "contact@drbenaicha.com",
    /** International format, digits only after the +. */
    whatsapp: "+21694838384",
    whatsappDisplay: "+216 94 838 384",
    phone: "+21673108422",
    phoneDisplay: "+216 73 108 422",
    /**
     * The landline is published on the official website. Flagged so the
     * practice can hide it with a single edit if it is not reachable.
     */
    phonePendingConfirmation: true,
  },

  address: {
    line1: { fr: "2ème étage, Bureau N° 2.3 — Complexe bureautique EZZAHRA", ar: "الطابق الثاني، مكتب رقم 2.3 — مجمع إزهرة التجاري", en: "2nd floor, Office 2.3 — EZZAHRA office complex" },
    line2: { fr: "En face de Ruspina Médical", ar: "مقابل عيادة رسبينا مديكال", en: "Opposite Ruspina Médical" },
    line3: { fr: "Avenue du Combattant Suprême (Route de Kairouan)", ar: "شارع المقاتل الأعلى (طريق القيروان)", en: "Avenue du Combattant Suprême (Route de Kairouan)" },
    city: { fr: "Monastir", ar: "موناستير", en: "Monastir" },
    postalCode: "5000",
    country: { fr: "Tunisie", ar: "تونس", en: "Tunisia" },
    countryCode: "TN",
    /** Coordinates of the practice (Monastir, Tunisia). */
    latitude: 35.7776,
    longitude: 10.8263,
    mapsUrl: "https://maps.app.goo.gl/53uJHvwEKcfFTydG7",
    /** Embeddable Google Maps iframe (no API key required). */
    mapEmbedUrl:
      "https://www.google.com/maps?q=35.7776,10.8263&hl=fr&z=16&output=embed",
    /** OpenStreetMap fallback — useful when Google embed is blocked. */
    mapFallbackUrl:
      "https://www.openstreetmap.org/export/embed.html?bbox=10.81%2C35.77%2C10.84%2C35.79&layer=mapnik&marker=35.7776%2C10.8263",
  },

  /**
   * Opening hours — published on the official website.
   * `closed` days are simply omitted from the list.
   */
  openingHours: [
    {
      days: { fr: "Lundi – Vendredi", ar: "من الاثنين إلى الجمعة", en: "Monday – Friday" },
      time: "08:00 – 15:00",
    },
    {
      days: { fr: "Samedi", ar: "السبت", en: "Saturday" },
      time: "08:00 – 13:00",
    },
  ],
  /** Sunday / public holidays: the practice is closed. */
  closedDays: { fr: "Dimanche et jours fériés", ar: "الأحد والأيام العطلة", en: "Sunday and public holidays" },

  /** Social profiles — empty by default: do not publish links that do not exist. */
  social: {
    facebook: "",
    instagram: "",
    linkedin: "",
    youtube: "",
  },

  /** Primary navigation. Targets are locale-less and get prefixed automatically. */
  navigation: [
    { key: "home", href: "/" },
    { key: "about", href: "/about" },
    { key: "specialties", href: "/specialties" },
    { key: "gallery", href: "/gallery" },
    { key: "faq", href: "/faq" },
    { key: "contact", href: "/contact" },
  ],

  /** SEO defaults. Titles are suffixed with the doctor name. */
  seo: {
    defaultTitle: {
      fr: "Chirurgien esthétique à Monastir",
      ar: "جراح تجميلي في موناستير",
      en: "Aesthetic surgeon in Monastir",
    },
    titleTemplate: "%s | Dr Mehdi Ben Aicha",
    description: {
      fr: "Dr Mehdi Ben Aicha, chirurgien esthétique à Monastir : lifting facial, rhinoplastie, blépharoplastie, chirurgie mammaire, médecine esthétique, chirurgie maxillo-faciale et reconstructrice.",
      ar: "الدكتور مهدي بن عائشة، جراح تجميلي في موناستير: شد الوجه، تجميل الأنف، شد الجفون، جراحة الثدي، الطب التجميلي، جراحة الوجه والفكين والجراحة الترميمية.",
      en: "Dr Mehdi Ben Aicha, aesthetic surgeon in Monastir: facelift, rhinoplasty, blepharoplasty, breast surgery, aesthetic medicine, maxillofacial and reconstructive surgery.",
    },
    keywords: {
      fr: [
        "chirurgien esthétique Monastir",
        "chirurgie esthétique Tunisie",
        "chirurgien maxillo-facial Monastir",
        "médecine esthétique Monastir",
        "rhinoplastie Tunisie",
        "lifting facial Tunisie",
        "chirurgie reconstructrice Tunisie",
      ],
      ar: [
        "جراح تجميلي موناستير",
        "جراحة تجميل تونس",
        "جراح وجه وفكين موناستير",
        "طب تجميلي موناستير",
        "تجميل الأنف تونس",
        "شد الوجه تونس",
        "جراحة ترميمية تونس",
      ],
      en: [
        "aesthetic surgeon Monastir",
        "cosmetic surgery Tunisia",
        "maxillofacial surgeon Monastir",
        "aesthetic medicine Monastir",
        "rhinoplasty Tunisia",
        "facelift Tunisia",
        "reconstructive surgery Tunisia",
      ],
    },
  },

  /**
   * Alternative text of the photographs of the practice.
   *
   * Every image carries a description of what it actually shows, in the
   * three languages of the site. It is kept here so the same picture is
   * always described in the same way, whichever page displays it.
   */
  imageAlt: {
    doctorPortrait: {
      fr: "Portrait du Dr Mehdi Ben Aicha, chirurgien à Monastir",
      ar: "صورة الدكتور مهدي بن عائشة، جرّاح في موناستير",
      en: "Portrait of Dr Mehdi Ben Aicha, surgeon in Monastir",
    },
    doctorPractice: {
      fr: "Le Dr Ben Aicha dans son cabinet de Monastir",
      ar: "الدكتور بن عائشة في عيادته بموناستير",
      en: "Dr Ben Aicha in his practice in Monastir",
    },
    clinicReception: {
      fr: "Accueil du cabinet, au complexe EZZAHRA",
      ar: "مدخل العيادة في مجمع إزهرة التجاري",
      en: "Reception of the practice, at the EZZAHRA complex",
    },
    consultationRoom: {
      fr: "Salle de consultation du cabinet",
      ar: "قاعة الاستشارة في العيادة",
      en: "Consultation room of the practice",
    },
    operatingTheatre: {
      fr: "Bloc opératoire et environnement de chirurgie maxillo-faciale",
      ar: "غرفة العمليات وبيئة الجراحة الفكية الوجهية",
      en: "Operating theatre and maxillofacial surgery environment",
    },
  } as const,

  /** Legal / administrative details used in the legal notices. */
  legal: {
    siteName: "Dr Mehdi Ben Aicha",
    publisher: { fr: "Dr Mehdi Ben Aicha", ar: "الدكتور مهدي بن عائشة", en: "Dr Mehdi Ben Aicha" },
    hosting: "Vercel Inc.",
    /** Filled in by the practice — replace with the real registration numbers. */
    registrationNumber: "",
    medicalRegister: "",
  },
} as const;

export type SiteConfig = typeof siteConfig;

/** Convenience helper: absolute URL for a given path. */
export function absoluteUrl(path = ""): string {
  const base = siteConfig.url.replace(/\/$/, "");
  const clean = path.replace(/^\//, "");
  return clean ? `${base}/${clean}` : base;
}
