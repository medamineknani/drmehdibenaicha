import type { Procedure } from "./types";

export const procedures: Procedure[] = [
  {
    slug: "osteotomie-le-fort-i",
    category: "chirurgie-orthognatique",
    title: "Le Fort I osteotomy",
    excerpt:
      "The Le Fort I osteotomy repositions the upper jaw to correct a bite discrepancy and harmonise the profile.",
    image: "/images/osteotomie-le-fort-i.webp",
    imageAlt:
      "Maxillofacial anatomy illustration for orthognathic surgery",
    featured: true,
    practical: {
      duration: "2 to 3 hours",
      anesthesia: "General anaesthesia",
      setting: "Operating theatre, with short hospital stay",
      results:
        "Corrected bite and harmonised profile, visible once the fixation period is over",
    },
    sections: [
      {
        id: "overview",
        title: "Overview",
        paragraphs: [
          "The Le Fort I osteotomy is the reference procedure for repositioning the upper jaw. It is indicated when the maxilla is retruded, over-projected or asymmetric, causing a bite disorder and/or an alteration of the profile.",
          "It almost always forms part of an orthodontic plan: the teeth are prepared by a decompensation treatment before the operation, then intermaxillary fixation is placed after the osteotomy.",
        ],
      },
      {
        id: "intervention",
        title: "What the procedure involves",
        paragraphs: [
          "An intra-oral incision allows the mucosa to be reflected and the lateral surfaces of the maxilla to be reached. The osteotomy is performed at the level of the Le Fort I line, then the upper fragment is repositioned and fixed with plates and screws.",
          "Repositioning changes the relationship between the two jaws, and therefore the bite, which has consequences for the nose, the lips and the chin.",
        ],
        list: [
          "Intra-oral approach: no external scar",
          "Horizontal osteotomy of the upper jaw",
          "Repositioning of the fragment and fixation with plates and screws",
          "Intermaxillary fixation and start of the orthodontic treatment",
        ],
      },
      {
        id: "indications",
        title: "Indications",
        list: [
          "Maxillary retrusion (maxillary micrognathia) with a concave profile",
          "Maxillary excess (maxillary prognathia)",
          "Severe bite disorders that cannot be corrected orthodontically",
          "Asymmetry of the upper jaw",
          "Nasal obstruction related to the position of the maxilla",
          "Sleep apnoea with a maxillofacial component",
        ],
      },
      {
        id: "consultation",
        title: "The consultation",
        paragraphs: [
          "The consultation is both orthodontic and surgical. Cephalometric analysis, occlusal examination, assessment of respiratory function and simulation of the facial result determine the indication.",
          "The surgeon discusses the treatment plan, the sequence of care and the expected result with the orthodontist.",
        ],
      },
      {
        id: "preparation",
        title: "Preparation and aftercare",
        list: [
          "Complete orthodontic and cephalometric workup",
          "Pre-operative workup and anaesthesia consultation",
          "Prior orthodontic decompensation",
          "Scheduling of the surgery with the orthodontist",
        ],
      },
      {
        id: "recovery",
        title: "Recovery",
        paragraphs: [
          "The post-operative course involves marked facial swelling — it peaks during the first days and then settles over two to three weeks — together with bruising and difficulty eating and speaking.",
          "Intermaxillary fixation is generally in place for one to two weeks. Return to work is possible after two to three weeks, and physical activity after one month.",
        ],
      },
      {
        id: "risks",
        title: "Risks and limits",
        paragraphs: [
          "The risks include haemorrhage, infection, bone necrosis, secondary displacement of the fragment, sensory disturbance of the maxillary nerves (nasal, infra-orbital) and post-operative sinus infections.",
          "The final position depends on a sound orthodontic plan: an error of a few millimetres is visible in the profile.",
        ],
        list: [
          "Sensory disturbance of the upper lip and the nose",
          "Infection of the maxillary sinuses",
          "Secondary displacement in the absence of stable fixation",
          "Facial result dependent on exact planning",
        ],
      },
    ],
    faqs: [
      {
        question: "Are there visible scars?",
        answer:
          "No: the approach is entirely intra-oral. The scars remain inside the mouth and are invisible once healing is complete.",
      },
      {
        question: "Do you need an orthodontist before the operation?",
        answer:
          "In the great majority of cases, yes. An orthodontic treatment prepares the occlusion before the operation and continues afterwards, to fix and stabilise the result.",
      },
      {
        question: "How long does the complete treatment take?",
        answer:
          "The full orthodontic treatment usually lasts one to two years, of which the period around the surgery — decompensation followed by finishing — accounts for several months.",
      },
      {
        question: "Does breathing improve?",
        answer:
          "Repositioning the upper jaw can widen the nasal passage and improve breathing. This benefit is particularly clear in certain indications, such as sleep apnoea.",
      },
    ],
    seo: {
      title: "Le Fort I osteotomy in Tunisia",
      description:
        "Le Fort I osteotomy: correction of the upper jaw, indications, recovery and risks. Dr Mehdi Ben Aicha, Monastir.",
    },
  },
  {
    slug: "osteotomie-bimaxillaire",
    category: "chirurgie-orthognatique",
    title: "Bimaxillary osteotomy",
    excerpt:
      "The bimaxillary osteotomy repositions both jaws in a single procedure, to correct the bite and the profile.",
    image: "/images/osteotomie-bimaxillaire.webp",
    imageAlt:
      "Maxillofacial anatomy illustration for orthognathic surgery",
    featured: true,
    practical: {
      duration: "3 to 4 hours",
      anesthesia: "General anaesthesia",
      setting: "Operating theatre, with short hospital stay",
      results:
        "Bite and profile corrected together, visible once the swelling resolves",
    },
    sections: [
      {
        id: "overview",
        title: "Overview",
        paragraphs: [
          "The bimaxillary osteotomy combines an osteotomy of the upper jaw (Le Fort I) and an osteotomy of the lower jaw (Bichat). It is indicated when both jaws are involved in the disharmony.",
          "It is the most comprehensive procedure in orthognathic surgery: it corrects the bite, the profile, masticatory function and often breathing in a single operative session.",
        ],
      },
      {
        id: "intervention",
        title: "What the procedure involves",
        paragraphs: [
          "Both osteotomies are performed through the mouth. The fragments are repositioned simultaneously to obtain the intended bite, then fixed with plates and screws. The orthodontist places the intermaxillary fixation.",
          "Simulating the result beforehand — on photographs or with virtual surgery — is a tool for safety and precision.",
        ],
        list: [
          "Osteotomy of the upper jaw and of the lower jaw",
          "Simultaneous repositioning according to the pre-operative simulation",
          "Fixation with plates and screws",
          "Intermaxillary fixation and continuation of the orthodontic treatment",
        ],
      },
      {
        id: "indications",
        title: "Indications",
        list: [
          "Class II or III malocclusion involving both jaws",
          "Pronounced facial asymmetry",
          "Global maxillofacial dysmorphia",
          "Severe masticatory and occlusal disorders",
          "Obstructive sleep apnoea syndrome with a skeletal component",
          "Associated nasal respiratory insufficiency",
        ],
      },
      {
        id: "consultation",
        title: "The consultation",
        paragraphs: [
          "The consultation brings together the orthodontist and the surgeon. Cephalometric analysis, clinical occlusal examination, assessment of respiratory function and simulation of the result guide the planning.",
          "The protocol, the orthodontic sequence and the risks are presented in detail before any decision is taken.",
        ],
      },
      {
        id: "preparation",
        title: "Preparation and aftercare",
        list: [
          "Orthodontic, cephalometric and photographic workup",
          "Orthodontic decompensation over 6 to 18 months",
          "Pre-operative workup and anaesthesia consultation",
          "Digital surgical simulation before the procedure",
        ],
      },
      {
        id: "recovery",
        title: "Recovery",
        paragraphs: [
          "Recovery is comparable to that of a single osteotomy, with marked facial swelling during the first days, bruising, pain and a blended diet for the first week.",
          "Intermaxillary fixation usually lasts one to two weeks. Return to work takes place after two to three weeks.",
        ],
      },
      {
        id: "risks",
        title: "Risks and limits",
        paragraphs: [
          "The risks are those of both osteotomies: haemorrhage, infection, bone necrosis, sensory disturbance (labial, mental, infra-orbital), sinus infections and secondary displacement.",
          "The precision of the repositioning is decisive: an error of a few millimetres significantly alters the profile and the bite.",
        ],
        list: [
          "Prolonged numbness of the lips and the chin",
          "Difficulty chewing during the fixation phase",
          "Gingival sensory disturbance",
          "A prolonged orthodontic phase after the operation",
        ],
      },
    ],
    faqs: [
      {
        question: "Why are both jaws treated together?",
        answer:
          "Treating both jaws produces a harmonious result: correcting a single jaw in an unbalanced face often leads to an unnatural bite and profile.",
      },
      {
        question: "Is the procedure long and difficult?",
        answer:
          "It lasts between three and four hours. The post-operative course is heavier than for a single osteotomy: the swelling is more marked and the recovery period slightly longer.",
      },
      {
        question: "Is there a risk to the sensitivity of the chin?",
        answer:
          "Osteotomy of the lower jaw can affect the mental nerve, which is responsible for the sensitivity of the lower lip and the chin. Numbness is common and usually settles with time, but it may persist.",
      },
      {
        question: "Is orthodontic treatment mandatory?",
        answer:
          "Yes. Without prior orthodontic preparation and continuation of the treatment after the operation, neither the occlusal result nor its stability can be guaranteed.",
      },
    ],
    seo: {
      title: "Bimaxillary osteotomy in Tunisia",
      description:
        "Bimaxillary osteotomy: simultaneous correction of both jaws, indications, recovery and risks. Dr Mehdi Ben Aicha, Monastir.",
    },
  },
  {
    slug: "genioplastie",
    category: "chirurgie-orthognatique",
    title: "Genioplasty",
    excerpt:
      "Genioplasty repositions the chin, whether it is retruded, over-projected or asymmetric, to refine the profile.",
    image: "/images/genioplastie.webp",
    imageAlt:
      "Anatomical illustration of the chin for genioplasty",
    featured: false,
    practical: {
      duration: "1 to 2 hours",
      anesthesia: "General anaesthesia or local anaesthesia with sedation",
      setting: "Operating theatre, outpatient or short hospital stay",
      results:
        "Chin profile corrected, visible once the swelling resolves",
    },
    sections: [
      {
        id: "overview",
        title: "Overview",
        paragraphs: [
          "Genioplasty is an osteotomy of the chin that allows it to be repositioned in three dimensions: forwards, backwards, upwards or sideways. It can also be combined with a reduction in chin height or with correction of an asymmetry.",
          "On its own, it does not correct a malocclusion. Combined with a jaw osteotomy, it contributes to the harmony of the profile — which is why it is frequently associated with bimaxillary surgery.",
        ],
      },
      {
        id: "intervention",
        title: "What the procedure involves",
        paragraphs: [
          "Through an intra-oral approach, an osteotomy is performed across the chin. The bony fragment is repositioned then fixed with a plate or screws, preserving the attachment of the muscles and the soft tissue.",
          "The procedure is often combined with liposuction of the chin and the neck to obtain a more harmonious result.",
        ],
        list: [
          "Intra-oral approach: no external scar",
          "Osteotomy of the chin",
          "Three-dimensional repositioning and fixation",
          "Cervical liposuction if required",
        ],
      },
      {
        id: "indications",
        title: "Indications",
        list: [
          "Retruded chin (retrognathia) responsible for an unbalanced profile",
          "Over-projected chin or pointed chin",
          "Asymmetry of the chin",
          "Chin that is too wide",
          "Complement to a jaw osteotomy",
          "Second chin in the profile following rhinoplasty",
        ],
      },
      {
        id: "consultation",
        title: "The consultation",
        paragraphs: [
          "Analysis of the profile — from the front and in profile — and of the occlusion determines the indication. It is essential to check that correcting the chin does not unbalance the lips or the relationship with the incisors.",
          "The surgeon simulates the result and discusses whether an isolated or an associated correction is appropriate.",
        ],
      },
      {
        id: "preparation",
        title: "Preparation and aftercare",
        list: [
          "Orthodontic workup if jaw surgery is associated",
          "Pre-operative workup and anaesthesia consultation",
          "Stopping aspirin and anticoagulants on medical advice",
          "Planning of the associated cervical liposuction",
        ],
      },
      {
        id: "recovery",
        title: "Recovery",
        paragraphs: [
          "The post-operative course involves swelling of the chin and the neck, bruising and difficulty chewing for a few days. Sutures are dissolvable or are removed around the tenth day.",
          "The result is visible once the swelling resolves, in two to four weeks, and then stabilises.",
        ],
      },
      {
        id: "risks",
        title: "Risks and limits",
        paragraphs: [
          "The risks include a haematoma, infection, bone necrosis, sensory disturbance of the chin and the lower lip (mental nerve), difficulty opening the mouth and, rarely, abnormal bone healing.",
        ],
        list: [
          "Numbness of the chin and the lower lip",
          "Haematoma of the chin, sometimes sizeable",
          "Difficulty opening the mouth and chewing",
          "An imprecise result if the simulation was insufficient",
        ],
      },
    ],
    faqs: [
      {
        question: "Does genioplasty change the bite?",
        answer:
          "Not directly: it does not move the teeth. It changes the position of the chin bone beneath the incisors. If it changes the height of the chin too much, a bone graft may be needed to preserve the bite.",
      },
      {
        question: "Can it be done on its own?",
        answer:
          "Yes, when the bite is correct and the chin is the only element involved. When the jaws are also involved, it is combined with a jaw osteotomy.",
      },
      {
        question: "Is chin numbness permanent?",
        answer:
          "Numbness is common after the osteotomy. It generally improves over several months, but part of the sensory deficit may persist in the long term.",
      },
      {
        question: "Are there scars?",
        answer:
          "The approach is intra-oral: the scar lies inside the lower lip and is not visible.",
      },
    ],
    seo: {
      title: "Genioplasty in Monastir",
      description:
        "Genioplasty: correction of a retruded or over-projected chin, technique, recovery and risks. Dr Mehdi Ben Aicha, Monastir.",
    },
  },
];

export default procedures;
