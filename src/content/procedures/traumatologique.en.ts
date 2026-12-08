import type { Procedure } from "./types";

export const procedures: Procedure[] = [
  {
    slug: "chirurgie-fractures",
    category: "chirurgie-traumatologique",
    title: "Fracture surgery",
    excerpt:
      "Surgery for fractures of the face, the jaws and the orbit restores bony alignment and function.",
    image: "/images/chirurgie-fractures.webp",
    imageAlt:
      "Maxillofacial surgery environment in Monastir",
    featured: true,
    practical: {
      duration: "1 to 4 hours",
      anesthesia: "General anaesthesia",
      setting: "Operating theatre, with hospital stay",
      results:
        "Bone healing and functional recovery over 6 to 12 weeks",
    },
    sections: [
      {
        id: "overview",
        title: "Overview",
        paragraphs: [
          "Maxillofacial fracture surgery covers fractures of the face, the jaws, the orbit and the forehead. They are often associated with other traumatic lesions and call for team-based care.",
          "The objective is twofold: to restore bony alignment — the condition of function — and to limit aesthetic sequelae. The decision to operate depends on the type of fracture, the displacement, the functional impairment and the general condition of the patient.",
        ],
      },
      {
        id: "intervention",
        title: "What the procedure involves",
        paragraphs: [
          "Fractures are reduced and stabilised with plates and screws, most often through an intra-oral route for the jaws, which avoids external scars. Orbital fractures are approached through the conjunctiva or the skin.",
          "In a recent trauma, the priority is exploration for a serious associated lesion: haemorrhage, damage to the globe, intracranial lesion.",
        ],
        list: [
          "Anatomical reduction of the fractured fragments",
          "Stabilisation with plates and screws",
          "Associated treatment of soft-tissue lesions",
          "Immobilisation and monitoring of bone healing",
        ],
      },
      {
        id: "indications",
        title: "Indications",
        list: [
          "Mandibular fracture with a bite disorder",
          "Orbital floor fracture with diplopia or enophthalmos",
          "Zygomatic fracture with facial deformity",
          "Fracture of the forehead or of the lateral wall of the nose",
          "Displaced fracture in an at-risk patient",
          "Open fracture with soft-tissue lesions",
        ],
      },
      {
        id: "consultation",
        title: "The consultation",
        paragraphs: [
          "It takes place either urgently or deferred, depending on the context. The examination looks for abnormal mobility of the face, crepitus, a bite disorder, diplopia and nerve involvement.",
          "Imaging — a CT scan of the facial skeleton — is indispensable for the planning. Fractures of the teeth and of the alveolar arch are also looked for.",
        ],
      },
      {
        id: "preparation",
        title: "Preparation and aftercare",
        list: [
          "Imaging workup: CT scan of the facial skeleton",
          "Anaesthetic and pre-operative assessment",
          "Treatment of an associated dental emergency if needed",
          "Informing the patient about immobilisation and diet",
        ],
      },
      {
        id: "recovery",
        title: "Recovery",
        paragraphs: [
          "The post-operative course involves marked swelling, bruising, pain and restricted mouth opening during the first weeks. A blended diet is needed for three to six weeks, depending on bone healing.",
          "Follow-up appointments are arranged to monitor bone healing and allow the immobilisation to be removed. A full return to normal takes two to three months.",
        ],
      },
      {
        id: "risks",
        title: "Risks and limits",
        paragraphs: [
          "The risks are infection, haematoma, bone necrosis, abnormal healing, persistent sensory disturbance (mental, infra-orbital, temporal nerve) and aesthetic sequelae.",
          "An orbital fracture can leave visual sequelae (residual diplopia) or visual field disorders. A floor fracture may be associated with a lesion of the lacrimal canal.",
        ],
        list: [
          "Lasting sensory disturbance of the chin and the cheekbone",
          "Infection of the surgical site or of the fixation material",
          "Visible scars when a cutaneous approach is used at the arch",
          "Residual diplopia or enophthalmos after an orbital fracture",
        ],
      },
    ],
    faqs: [
      {
        question: "Does every facial fracture require surgery?",
        answer:
          "No. Fractures that are not displaced, with no functional impairment and no deformity, are monitored. The indication for osteosynthesis rests on the displacement, the loss of function and the patient's condition.",
      },
      {
        question: "How soon should the operation take place?",
        answer:
          "Surgery is usually urgent in the case of a mandibular fracture with a bite disorder. When swelling is marked, the procedure may be postponed by a few days for anaesthetic safety reasons.",
      },
      {
        question: "Do plates and screws have to be removed?",
        answer:
          "They are generally left in place: removing them is not necessary and would expose the bone to a new fracture. They can, however, be removed if they cause infection or irritation.",
      },
      {
        question: "How long does immobilisation last?",
        answer:
          "It lasts from three to six weeks, depending on the location and on the strength of the healing. A clinical and radiographic check determines when it is removed.",
      },
    ],
    seo: {
      title: "Facial fracture surgery in Monastir",
      description:
        "Maxillofacial fracture surgery: jaws, orbit, zygoma, indication and recovery. Dr Mehdi Ben Aicha, Monastir.",
    },
  },
  {
    slug: "chirurgie-tumorale-maxillo-faciale",
    category: "chirurgie-traumatologique",
    title: "Maxillofacial tumour surgery",
    excerpt:
      "Maxillofacial tumour surgery removes tumours of the face, the jaws and the soft tissues, then reconstructs the site.",
    image: "/images/chirurgie-tumorale-maxillo-faciale.webp",
    imageAlt:
      "Illustration of maxillofacial tumour and reconstructive surgery",
    featured: false,
    practical: {
      duration: "2 to 6 hours",
      anesthesia: "General anaesthesia",
      setting: "Operating theatre, with hospital stay",
      results:
        "Tumour removed and site reconstructed, with long-term surveillance",
    },
    sections: [
      {
        id: "overview",
        title: "Overview",
        paragraphs: [
          "Maxillofacial tumour surgery covers tumours of the soft tissues of the face, of the jaws, of the sinuses and of the salivary glands. It combines understanding the tumour with reconstructing the operated site.",
          "Care is multidisciplinary: maxillofacial surgery, general surgery, oncology, radiotherapy, radiology and pathology. The treatment plan is discussed in a multidisciplinary team meeting.",
        ],
      },
      {
        id: "intervention",
        title: "What the procedure involves",
        paragraphs: [
          "The tumour is excised with margins adapted to its type and stage. The reconstruction — local, regional or free flap — is planned before the excision, so that a valid vascular pedicle is available.",
          "Adjuvant treatments (radiotherapy, chemotherapy) are decided on the basis of the histopathological analysis and the staging.",
        ],
        list: [
          "Excision of the tumour with safety margins",
          "Immediate or delayed reconstruction of the operated site",
          "Complete histopathological analysis and staging",
          "Scheduled clinical and imaging follow-up",
        ],
      },
      {
        id: "indications",
        title: "Indications",
        list: [
          "Soft-tissue tumours of the face and neck",
          "Jaw tumours: osteosarcomas, chondrosarcomas, tumour cysts",
          "Parotid salivary gland tumours",
          "Maxillary sinus tumours",
          "Squamous cell carcinomas of the oral cavity",
          "Cutaneous or nodal metastases of the head and neck",
        ],
      },
      {
        id: "consultation",
        title: "The consultation",
        paragraphs: [
          "Clinical examination, imaging (CT, MRI) and biopsy characterise the tumour and its extent. The staging is established before the therapeutic strategy is decided.",
          "The surgeon explains the sequence of treatments, the functional and aesthetic consequences, and the need for long-term follow-up.",
        ],
      },
      {
        id: "preparation",
        title: "Preparation and aftercare",
        list: [
          "Extension workup and multidisciplinary team meeting",
          "Complete anaesthetic and pre-operative assessment",
          "Strict smoking cessation: it conditions flap survival",
          "Planning of the reconstruction before the excision",
        ],
      },
      {
        id: "recovery",
        title: "Recovery",
        paragraphs: [
          "The post-operative course is demanding: swelling, bruising, pain, daily care, and sometimes enteral or blended feeding. Flap monitoring is intensive.",
          "Convalescence lasts several weeks, and the reconstruction continues to improve over several months.",
        ],
      },
      {
        id: "risks",
        title: "Risks and limits",
        paragraphs: [
          "The risks are flap necrosis, infection, haemorrhage, fistula, loosening of the fixation and reconstruction complications. The risk of local recurrence and of metastasis calls for regular follow-up.",
          "Adjuvant treatment (radiotherapy) can increase the risk of necrosis and delay healing.",
        ],
        list: [
          "Failure of the reconstruction through flap necrosis",
          "Infection and delayed healing",
          "Delayed healing related to adjuvant treatments",
          "Local or metastatic recurrence requiring long-term follow-up",
        ],
      },
    ],
    faqs: [
      {
        question: "When is surgery decided?",
        answer:
          "Operability is decided in a multidisciplinary team meeting, after the extension workup. It depends on the location, the aggressiveness and the general condition of the patient.",
      },
      {
        question: "Is the reconstruction immediate?",
        answer:
          "In many cases it is performed in the same operative session. The decision depends on the condition of the tissues and on the possibility of having a well-vascularised flap available.",
      },
      {
        question: "Which treatments complete the surgery?",
        answer:
          "They depend on the histopathological analysis: radiotherapy, chemotherapy or targeted treatments may be indicated. They are discussed in a multidisciplinary team meeting.",
      },
      {
        question: "Is follow-up long-term?",
        answer:
          "Yes, regular follow-up over several years is necessary: clinical examination, imaging and monitoring for local and distant recurrence.",
      },
    ],
    seo: {
      title: "Maxillofacial tumour surgery in Monastir",
      description:
        "Maxillofacial tumour surgery: jaw and soft-tissue tumours, reconstruction and follow-up. Dr Mehdi Ben Aicha, Monastir.",
    },
  },
];

export default procedures;
