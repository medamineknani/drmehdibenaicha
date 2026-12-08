import type { Procedure } from "./types";

export const procedures: Procedure[] = [
  {
    slug: "chirurgie-reconstructrice",
    category: "chirurgie-reconstructrice",
    title: "Reconstructive surgery",
    excerpt:
      "Reconstructive surgery restores the shape and the function altered by an injury, a trauma or a previous surgery.",
    image: "/images/chirurgie-reconstructrice.webp",
    imageAlt:
      "Illustration of cervico-facial reconstructive surgery",
    featured: true,
    practical: {
      duration: "1 to 6 hours depending on the extent",
      anesthesia: "General anaesthesia",
      setting: "Operating theatre, with hospital stay",
      results:
        "Progressive restoration of shape and function over 3 to 12 months",
    },
    sections: [
      {
        id: "overview",
        title: "Overview",
        paragraphs: [
          "Reconstructive surgery aims to restore a shape, a function or an appearance altered by a traumatic lesion, an extensive excision, a tumour process or a surgical complication.",
          "It draws on clinical analysis, knowledge of anatomy and microsurgical techniques: skin flaps, musculocutaneous flaps, free flaps and grafts. Reconstruction is never improvised: it is planned from the tissue loss.",
        ],
      },
      {
        id: "intervention",
        title: "What the procedure involves",
        paragraphs: [
          "The procedure combines excision of the lesion, when one is present, with reconstruction of the site. The tissue transfer — local, regional or free — is chosen according to the volume required, the quality of the available tissue and the vascularisation of the area.",
        ],
        list: [
          "Analysis of the tissue loss and planning of the reconstruction",
          "Excision of the lesion if required",
          "Tissue transfer: local, regional or free flap",
          "Reconstruction in one or more operative stages",
        ],
      },
      {
        id: "indications",
        title: "Indications",
        list: [
          "Tissue loss of the face and neck after trauma",
          "Reconstruction after extensive tumour excision",
          "Sequelae of burns or necrosis",
          "Functional and aesthetic deficits after aggressive surgery",
          "Reconstruction of the nose, the ear, the lips and the eyelids",
          "Complications and sequelae of previous surgery",
        ],
      },
      {
        id: "consultation",
        title: "The consultation",
        paragraphs: [
          "The assessment is exhaustive: examination of the lesion and the neighbouring tissues, assessment of the patient's general condition, search for risk factors (smoking, diabetes, corticosteroid therapy), vascular assessment and discussion of the treatment plan.",
          "The surgeon explains the alternatives, the possible succession of several operative stages, the expected results and the limits of the procedure.",
        ],
      },
      {
        id: "preparation",
        title: "Preparation and aftercare",
        list: [
          "Complete pre-operative workup, including coagulation and infectious screening",
          "Strict smoking cessation: it conditions the success of the flaps",
          "Control of diabetes and of nutrition",
          "Planned hospital stay and organisation of the return home",
        ],
      },
      {
        id: "recovery",
        title: "Recovery",
        paragraphs: [
          "Post-operative monitoring is close, particularly for flaps: perfusion, temperature, appearance of the transfer. A close-monitoring protocol is put in place.",
          "Recovery is long: swelling, bruising and tension, with the final appearance settling over several months. Nursing care and dressings are sometimes needed.",
        ],
      },
      {
        id: "risks",
        title: "Risks and limits",
        paragraphs: [
          "The main risks are partial or total flap necrosis, infection, compressive haematoma, fistula and failure of the vascular anastomosis. A return to theatre may be necessary.",
          "Smoking is the single most important risk factor: it multiplies the risk of failure of tissue transfers.",
        ],
        list: [
          "Flap necrosis: the most serious complication",
          "Infection of the operated site and of the donor site",
          "Delayed healing and repeat dressings",
          "Final results that may still be revised after several months",
        ],
      },
    ],
    faqs: [
      {
        question: "Is the reconstruction done in a single operation?",
        answer:
          "Not always. Some reconstructions require several operative stages, with an interval of a few weeks between each step. The treatment plan is detailed during the consultation.",
      },
      {
        question: "What role does smoking play?",
        answer:
          "Smoking markedly reduces skin blood flow and compromises flap survival and healing. Stopping before the operation and throughout the healing phase is imperative.",
      },
      {
        question: "Can a reconstruction be revised?",
        answer:
          "Yes, a revision is possible to correct a scar, an insufficient volume, an asymmetry or a complication. The timing and the extent of the revision depend on the situation.",
      },
      {
        question: "What are the warning signs after the operation?",
        answer:
          "Increasing pain, a change in the colour or temperature of the flap, discharge, fever or bleeding mean you should contact the practice without delay.",
      },
    ],
    seo: {
      title: "Reconstructive surgery in Monastir",
      description:
        "Reconstructive and maxillofacial surgery: flaps, microsurgery, reconstruction after injury. Dr Mehdi Ben Aicha, Monastir.",
    },
  },
  {
    slug: "reprise-cicatrices",
    category: "chirurgie-reconstructrice",
    title: "Scar revision and correction",
    excerpt:
      "Scar revision improves a scar that is unsightly, hypertrophic, retracted or painful.",
    image: "/images/reprise-cicatrices.webp",
    imageAlt:
      "Scar revision: illustration of reconstructive surgery",
    featured: false,
    practical: {
      duration: "30 minutes to 2 hours",
      anesthesia: "Local or general anaesthesia",
      setting: "Operating theatre, outpatient",
      results:
        "A finer, softer, better-integrated scar, visible between 3 and 12 months",
    },
    sections: [
      {
        id: "overview",
        title: "Overview",
        paragraphs: [
          "Scar revision is a procedure in aesthetic or reconstructive surgery that aims to correct the appearance, the suppleness or the pain of a scar. It concerns hypertrophic, retracted, irregular, discoloured or adherent scars.",
          "The result depends on the nature of the scar and on how long ago it formed: a recent scar is easier to correct than an old, fibrous one.",
        ],
      },
      {
        id: "intervention",
        title: "What the procedure involves",
        paragraphs: [
          "The scar is analysed, then the technique is adapted: excision and simple resuturing for an unsightly scar, a flap for tissue loss, a skin graft for a large area, or tissue-lifting techniques.",
        ],
        list: [
          "Analysis of the scar and the surrounding tissues",
          "Excision, resuturing or flap depending on the case",
          "Revision of the edges and realignment of the scar line",
          "Post-operative care and prevention of hypertrophy",
        ],
      },
      {
        id: "indications",
        title: "Indications",
        list: [
          "Hypertrophic scar or keloid",
          "Retracted scar limiting mobility",
          "Discoloured or irregular scar",
          "Painful, adherent or raised scar",
          "Scar from a previous surgical procedure",
          "Traumatic scar of the face",
        ],
      },
      {
        id: "consultation",
        title: "The consultation",
        paragraphs: [
          "The examination assesses the maturity of the scar, its colour, its texture, its tension and how deeply it adheres to the underlying planes. The surgeon looks for a cause of abnormal healing (infection, foreign body, inadequate blood supply).",
          "He indicates whether a revision is appropriate at this stage, or whether it is better to wait for the scar to mature fully — generally one year.",
        ],
      },
      {
        id: "preparation",
        title: "Preparation and aftercare",
        list: [
          "Stopping aspirin and anticoagulants on medical advice",
          "Stopping smoking for better healing",
          "Care of the area and hygiene of the site",
          "Information about the scar-prevention protocol",
        ],
      },
      {
        id: "recovery",
        title: "Recovery",
        paragraphs: [
          "The post-operative course is generally simple: redness, mild swelling and tenderness. Sutures are removed between five and ten days.",
          "The result builds over several months: scars remodel their collagen for one to two years.",
        ],
      },
      {
        id: "risks",
        title: "Risks and limits",
        paragraphs: [
          "Like any procedure, a revision carries the risks of infection, haematoma, wound opening and healing disorders. Hypertrophy can recur.",
          "The result does not always allow the scar to be removed entirely: the aim is to improve it, to blend it into the surrounding tissue and to make it more discreet.",
        ],
        list: [
          "Possible recurrence of a hypertrophic scar",
          "Risk of further delayed healing",
          "Sometimes a partial result on old scars",
          "Possible need for a second procedure",
        ],
      },
    ],
    faqs: [
      {
        question: "When should a scar be revised?",
        answer:
          "Generally once the scar has fully matured, that is about one year after the initial procedure. There are exceptions: a painful, infected or complicated scar.",
      },
      {
        question: "Can a keloid be revised?",
        answer:
          "A keloid has a strong tendency to recur. It requires associated medical treatment (injections, silicone dressings) and a cautious surgical approach.",
      },
      {
        question: "Do pink scars fade on their own?",
        answer:
          "Yes, they generally fade over one to two years. A revision is indicated if the scar remains visible or discoloured after that period, or earlier if there is significant cosmetic concern.",
      },
      {
        question: "Is the revision painful?",
        answer:
          "The procedure is painless thanks to the anaesthesia. The post-operative course involves tenderness and moderate swelling for a few days.",
      },
    ],
    seo: {
      title: "Scar revision and correction in Tunisia",
      description:
        "Scar revision: correction of hypertrophic, retracted or unsightly scars. Dr Mehdi Ben Aicha, Monastir.",
    },
  },
];

export default procedures;
