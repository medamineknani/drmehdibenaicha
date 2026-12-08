import type { Procedure } from "./types";

export const procedures: Procedure[] = [
  {
    slug: "chirurgie-dermatologique",
    category: "chirurgie-dermatologique",
    title: "Dermatological surgery",
    excerpt:
      "Dermatological surgery removes benign or suspicious skin lesions and reconstructs the operated site.",
    image: "/images/chirurgie-dermatologique.webp",
    imageAlt:
      "Clinical skin examination in dermatological surgery",
    featured: true,
    practical: {
      duration: "20 minutes to 1 h 30",
      anesthesia: "Local anaesthesia, sometimes with sedation",
      setting: "Operating theatre, outpatient",
      results:
        "Lesion removed and site healed, checked at 3 and 12 months",
    },
    sections: [
      {
        id: "overview",
        title: "Overview",
        paragraphs: [
          "Dermatological surgery consists in removing a skin lesion — naevus, cyst, lipoma, wart, tumour — and closing the operated site cleanly. It is part of a diagnostic process: a lesion is analysed first, and it is the result of the histopathological analysis that determines the width of the excision and the follow-up.",
          "The procedure is generally simple, quick and leaves little scarring, but it demands the same rigour as any other surgery.",
        ],
      },
      {
        id: "intervention",
        title: "What the procedure involves",
        paragraphs: [
          "The lesion is excised with safety margins adapted to its type. The underlying tissue is sutured with fine thread, and a protective dressing is applied.",
        ],
        list: [
          "Excision of the lesion with an adapted safety margin",
          "Reconstruction of the operated site by fine suturing",
          "Specimen sent for histopathological analysis",
          "Scar check at 3 months and at 12 months",
        ],
      },
      {
        id: "indications",
        title: "Indications",
        list: [
          "Pigmented naevi changing in size, colour or shape",
          "Cysts, lipomas and other benign swellings",
          "Warts resistant to medical treatment",
          "Chronic, irritating lesions or recurring after rupture",
          "Moles removed for cosmetic reasons",
          "Suspicion of a malignant skin lesion",
        ],
      },
      {
        id: "consultation",
        title: "The consultation",
        paragraphs: [
          "The skin examination is complete: every lesion is examined, photographed and described. The surgeon looks for warning signs — rapid change, asymmetry, irregular border, change of colour, bleeding.",
          "A biopsy may be carried out during the consultation if the lesion requires it, before any complete excision.",
        ],
      },
      {
        id: "preparation",
        title: "Preparation and aftercare",
        list: [
          "Pre-operative workup and anaesthesia consultation",
          "Stopping aspirin and anticoagulants on medical advice",
          "Cleaning of the area and shaving if indicated",
          "Information about the histopathological analysis and its timing",
          "Aftercare protocol to follow once the procedure is done",
        ],
      },
      {
        id: "recovery",
        title: "Recovery",
        paragraphs: [
          "The skin is tender and slightly swollen for 48 to 72 hours. Sutures are removed between five and ten days, or are dissolvable.",
          "Normal activities can resume immediately. The result of the histopathological analysis is passed on and explained to the patient.",
        ],
      },
      {
        id: "risks",
        title: "Risks and limits",
        paragraphs: [
          "The risks are a haematoma, infection, wound opening, a hypertrophic or atrophic scar and, more rarely, damage to underlying structures when a deep lesion is excised.",
          "The main long-term risk is recurrence: clinical follow-up is scheduled at 3, 6 and 12 months.",
        ],
        list: [
          "Recurrence of the lesion if the excision is incomplete",
          "Visible scar, particularly on the chest and back",
          "Hyperpigmentation or hypopigmentation of the scar area",
          "Delayed healing in smokers and diabetics",
        ],
      },
    ],
    faqs: [
      {
        question: "Is the excision painful?",
        answer:
          "The excision is carried out under local anaesthesia: the procedure itself is painless. The post-operative course involves local tenderness and moderate swelling for a few days.",
      },
      {
        question: "Must every lesion be removed?",
        answer:
          "No. The indication depends on the nature of the lesion, how it evolves and any cosmetic concern. Some naevi are simply monitored, while others are excised for diagnostic reasons. The decision is always a clinical one.",
      },
      {
        question: "When are the results of the analysis available?",
        answer:
          "The histopathological analysis is generally available within a few days. It determines how the case is managed: simple surveillance or further treatment.",
      },
      {
        question: "How is the quality of the scar ensured?",
        answer:
          "The quality of the scar depends on the tension, the location and the patient's skin. On the face and the scalp it is generally discreet. A scar revision is possible if needed.",
      },
    ],
    seo: {
      title: "Dermatological surgery in Monastir",
      description:
        "Dermatological surgery: excision of skin lesions, histopathological analysis, aftercare and risks. Dr Mehdi Ben Aicha, Monastir.",
    },
  },
  {
    slug: "chirurgie-tumorale-peau",
    category: "chirurgie-dermatologique",
    title: "Skin tumour surgery",
    excerpt:
      "Excision of skin tumours with safety margins, followed by reconstruction and long-term surveillance.",
    image: "/images/chirurgie-tumorale-peau.webp",
    imageAlt:
      "Skin tumour surgery: examination and excision",
    featured: false,
    practical: {
      duration: "30 minutes to 2 hours",
      anesthesia: "Local or general anaesthesia",
      setting: "Operating theatre, outpatient or short hospital stay",
      results:
        "Tumour removed with a safety margin, monitored for several years",
    },
    sections: [
      {
        id: "overview",
        title: "Overview",
        paragraphs: [
          "Skin tumour surgery covers the excision of cutaneous tumours: basal-cell and squamous-cell carcinomas, melanomas, adnexal tumours. The principle is simple and strict: remove the tumour with a margin of healthy tissue, then reconstruct the operated site.",
          "The reconstruction — direct suture, flap or graft — depends on the extent of the tissue loss and on its location. Surveillance is essential, because a skin cancer can recur or give rise to new lesions.",
        ],
      },
      {
        id: "intervention",
        title: "What the procedure involves",
        paragraphs: [
          "The tumour is excised with a safety margin adapted to its histological type and staging. The reconstruction is carried out in the same session or later, depending on the location and the size of the defect.",
          "Lymph node dissection may be discussed for certain tumours, in collaboration with the general surgery and oncology teams.",
        ],
        list: [
          "Excision of the tumour with a safety margin",
          "Reconstruction of the operated site: suture, flap or graft",
          "Complete histopathological analysis",
          "Scheduled clinical and dermatoscopic follow-up",
        ],
      },
      {
        id: "indications",
        title: "Indications",
        list: [
          "Confirmed or strongly suspected basal-cell or squamous-cell carcinoma",
          "Cutaneous melanoma: excision and staging",
          "Adnexal tumour of the scalp or the face",
          "Large tumour lesion",
          "Carcinoma arising on a chronic lesion or an irradiated area",
          "Skin graft following extensive excision",
        ],
      },
      {
        id: "consultation",
        title: "The consultation",
        paragraphs: [
          "The examination of the tumour and of its extension (depth, mobility, lymph nodes) is complete, and is often supplemented by ultrasound or dermatoscopy. The histopathological workup is most often already available.",
          "The surgeon explains why the safety margin is necessary, what reconstruction options exist and why long-term surveillance matters.",
        ],
      },
      {
        id: "preparation",
        title: "Preparation and aftercare",
        list: [
          "Pre-operative workup and anaesthesia consultation",
          "Stopping aspirin and anticoagulants on medical advice",
          "Stopping smoking: it conditions healing and reconstruction",
          "Reference photographs of the lesion",
        ],
      },
      {
        id: "recovery",
        title: "Recovery",
        paragraphs: [
          "The post-operative course depends on the extent of the excision: a simple suture or a graft dressing. Sutures are removed between ten and fifteen days, or are dissolvable.",
          "A follow-up appointment is scheduled to go over the histopathological result and to monitor the scar.",
        ],
      },
      {
        id: "risks",
        title: "Risks and limits",
        paragraphs: [
          "The risks are a haematoma, infection, necrosis of a flap or a graft, wound opening, infection of the donor site and lymphatic leakage after node dissection.",
          "Local recurrence and the appearance of new tumours remain possible, which makes long-term surveillance indispensable.",
        ],
        list: [
          "Local recurrence if the margin is insufficient",
          "Necrosis or infection of a flap or a graft",
          "Sensory disturbance in the operated area",
          "Permanent scarring after reconstruction",
        ],
      },
    ],
    faqs: [
      {
        question: "Why excise with a margin?",
        answer:
          "A margin of healthy tissue around the tumour reduces the risk of local recurrence. Its width depends on the type of skin cancer, its depth and the recommendations of the specialty.",
      },
      {
        question: "Is the reconstruction immediate?",
        answer:
          "In the majority of cases it is carried out in the same operative session. Depending on the size of the tissue loss and its location, a flap or a graft may be required.",
      },
      {
        question: "What follow-up is needed after tumour surgery?",
        answer:
          "A clinical and dermatoscopic check is scheduled according to the type of tumour, generally every 6 to 12 months, with a full skin examination at each visit.",
      },
      {
        question: "Can a skin tumour be treated without surgery?",
        answer:
          "Some superficial lesions can be managed with non-surgical treatments, but the tumour must first be identified. The histological diagnosis remains the reference.",
      },
    ],
    seo: {
      title: "Skin tumour surgery in Monastir",
      description:
        "Skin tumour surgery: excision with safety margins, reconstruction and surveillance. Dr Mehdi Ben Aicha, Monastir, Tunisia.",
    },
  },
];

export default procedures;
