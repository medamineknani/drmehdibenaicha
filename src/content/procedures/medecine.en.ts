import type { Procedure } from "./types";

export const procedures: Procedure[] = [
  {
    slug: "toxine-botulique",
    category: "medecine-esthetique",
    title: "Botulinum toxin A (Botox)",
    excerpt:
      "Botulinum toxin relaxes the muscles responsible for expression lines, for a rested and natural-looking face.",
    image: "/images/toxine-botulique.webp",
    imageAlt:
      "Aesthetic medicine procedure in the practice",
    featured: true,
    practical: {
      duration: "20 to 30 minutes",
      anesthesia: "None, or topical anaesthetic cream",
      setting: "Practice, no hospital stay",
      results:
        "Effect visible in 3 to 7 days, lasting 4 to 6 months",
    },
    sections: [
      {
        id: "overview",
        title: "Overview",
        paragraphs: [
          "Botulinum toxin A is a protein that temporarily blocks the nerve signal sent to the muscles. Injected in a targeted way, it relaxes the over-active muscles responsible for expression lines on the forehead, the glabellar lines and the 'crow's feet'.",
          "The aim is never to immobilise the face but to remove the permanent contraction that hollows out the lines. Keeping a slight degree of facial mobility preserves the naturalness of the gaze.",
        ],
      },
      {
        id: "intervention",
        title: "What the procedure involves",
        paragraphs: [
          "The injection points are determined by analysing muscle contraction, both at rest and during expression. The product is injected in micro-doses into the muscles concerned.",
          "The injection technique must be precise, and respect for the anatomy is decisive: an excessive dose can produce a frozen appearance or ptosis of the eyelid.",
        ],
        list: [
          "Analysis of muscle contraction and marking of the injection points",
          "Injection of micro-doses of type A botulinum toxin",
          "Massage of the site for an even distribution",
          "Check and possible touch-up after two weeks",
        ],
      },
      {
        id: "indications",
        title: "Indications",
        list: [
          "Forehead lines and glabellar lines",
          "Fine 'crow's feet' lines around the eyes",
          "Marked naso-labial expression lines",
          "Clenching and bruxism (a specific indication)",
          "Axillary or palmar hyperhidrosis",
          "Chronic migraine (a specialised indication)",
        ],
      },
      {
        id: "consultation",
        title: "The consultation",
        paragraphs: [
          "The consultation assesses muscle strength, defines what can be improved without freezing the expression and looks for contraindications (abnormal eyelid movements, certain neuromuscular diseases, pregnancy).",
          "The product, its dosage and the frequency of treatment are explained, along with the importance of follow-up: a touch-up at fifteen days allows the result to be adjusted.",
        ],
      },
      {
        id: "preparation",
        title: "Preparation and aftercare",
        list: [
          "Avoid massaging the area for 4 to 6 hours",
          "Do not lie down or make any intense effort on the same day",
          "No make-up or aggressive skin care for 24 hours",
          "Report any intake of anticoagulants",
        ],
      },
      {
        id: "recovery",
        title: "Recovery",
        paragraphs: [
          "Normal activities can resume immediately. Slight redness or small swellings at the injection points may persist for a few hours.",
          "The effect sets in progressively between the 3rd and the 7th day, reaches its maximum around the 15th day and lasts, on average, four to six months.",
        ],
      },
      {
        id: "risks",
        title: "Risks and limits",
        paragraphs: [
          "The usual side effects are benign: redness, swelling, rare bruising, slight pain at the injection point and transient headaches. Serious complications are rare: ptosis of the eyelid, diplopia, asymmetry of expression and diffusion of the product when the protocol is not respected.",
          "The effect fades progressively: maintenance sessions are needed to preserve the result.",
        ],
        list: [
          "Transient ptosis in case of excessive dosage or diffusion",
          "Temporary asymmetry of the expression",
          "Progressive effect: maintenance is needed every 4 to 6 months",
          "Absolute contraindication during pregnancy and breastfeeding",
        ],
      },
    ],
    faqs: [
      {
        question: "When does the effect appear?",
        answer:
          "No. The effect appears between the 3rd and the 7th day and reaches its maximum around the 15th day. A check is systematically offered at that point, in order to adjust the dosage if necessary.",
      },
      {
        question: "Does botulinum toxin freeze the face?",
        answer:
          "No, provided the dosage and the injection points are correctly chosen. The aim is to remove the excessive contraction that hollows out the lines, while preserving the expression and the mimicry of the face.",
      },
      {
        question: "How long does the effect last?",
        answer:
          "Four to six months on average. After that period the contractions gradually return and the lines reappear. Spaced-out maintenance sessions help to stabilise the result.",
      },
      {
        question: "Is it painful?",
        answer:
          "The most frequent effects are redness, slight swelling and sometimes a bruise at the injection point, which disappear within a few hours. Serious complications are rare and reversible.",
      },
    ],
    seo: {
      title: "Botulinum toxin A injections in Monastir",
      description:
        "Botulinum toxin A injections (Botox): expression lines, dosage, technique, duration of the effect and precautions. Dr Mehdi Ben Aicha, Monastir.",
    },
  },
  {
    slug: "fillers-acide-hyaluronique",
    category: "medecine-esthetique",
    title: "Fillers and hyaluronic acid injections",
    excerpt:
      "Fillers restore the volumes of the face and the hydration of the skin, with a measurable and reversible result.",
    image: "/images/fillers-acide-hyaluronique.webp",
    imageAlt:
      "Hyaluronic acid injection in aesthetic medicine",
    featured: true,
    practical: {
      duration: "30 to 60 minutes",
      anesthesia: "Topical anaesthetic cream",
      setting: "Practice, no hospital stay",
      results:
        "Immediate effect, lasting 6 to 18 months depending on the product and the area",
    },
    sections: [
      {
        id: "overview",
        title: "Overview",
        paragraphs: [
          "Hyaluronic acid fillers are injectable gels that restore the volumes lost from the face: hollows of the cheeks, thinning of the lips, naso-labial lines, transparency of the skin.",
          "Hyaluronic acid is a molecule naturally present in the body: its advantages are its biocompatibility and its reversible nature, since its effect gradually disappears.",
        ],
      },
      {
        id: "intervention",
        title: "What the procedure involves",
        paragraphs: [
          "The product best suited to the area is chosen: a very fluid product for superficial lines, a more voluminous product for deep filling. The injection is given with a needle or a cannula depending on the area.",
          "Analysis of the face at rest and during expression guides the volume injected: the aim is to restore a natural proportion, not to swell.",
        ],
        list: [
          "Choice of the product according to the depth and the area treated",
          "Injection by needle or cannula, in successive layers",
          "Modelling and massage of the area for an even distribution",
          "Check and possible touch-up after two weeks",
        ],
      },
      {
        id: "indications",
        title: "Indications",
        list: [
          "Hollows of the cheeks related to age or to weight loss",
          "Thinning of the lips and peri-buccal lines",
          "Marked naso-labial lines",
          "Recessed or unfavourable chin, not in harmony with the profile",
          "Insufficient cheekbones",
          "Hydration and radiance of the skin",
        ],
      },
      {
        id: "consultation",
        title: "The consultation",
        paragraphs: [
          "Morphological analysis is essential: it determines the volumes to be restored, allows the reaction to be predicted and rules out risk areas, in particular the arteries.",
          "The surgeon explains the reversible nature of the product, the variable duration of the effect, the precautions and the need for a check after the injection.",
        ],
      },
      {
        id: "preparation",
        title: "Preparation and aftercare",
        list: [
          "Avoid aspirin and anti-inflammatories the evening before if possible",
          "Do not massage the area for 48 hours",
          "No facial care or intense sport for 24 hours",
          "Reference photographs to follow the evolution",
        ],
      },
      {
        id: "recovery",
        title: "Recovery",
        paragraphs: [
          "Normal activities can resume immediately. Redness, slight swelling and sometimes bruising can occur and settle within a few hours to a few days.",
          "The effect is visible immediately, then stabilises over two to three weeks. A check is offered at that point.",
        ],
      },
      {
        id: "risks",
        title: "Risks and limits",
        paragraphs: [
          "The most frequent side effects are redness, swelling, transient pain and bruising. More rarely, inflammatory nodules or granulomas are observed.",
          "The most serious risk, although exceptional, is an intravascular injection with arterial occlusion, which requires emergency management. Strict respect for the anatomy and the use of traceable products limit this risk.",
        ],
        list: [
          "Progressive effect: maintenance is needed every 6 to 12 months",
          "Inflammatory nodules in case of a delayed reaction",
          "Irritations or temporary redness",
          "Contraindication in case of a history of hypersensitivity",
        ],
      },
    ],
    faqs: [
      {
        question: "Is the result reversible?",
        answer:
          "Yes, when the volume is chosen with care. An excessive injection can, on the contrary, give a swollen and artificial appearance. The judgement of the practitioner and the check at fifteen days make it possible to correct this excess.",
      },
      {
        question: "Can an injection be undone?",
        answer:
          "Yes. Hyaluronic acid is progressively broken down by the body. A hyaluronidase-based product can be used to correct an overcorrection, which is a significant advantage.",
      },
      {
        question: "Can it be combined with botulinum toxin?",
        answer:
          "Yes, and it is a frequent combination: the toxin relaxes the muscle that hollows out the line, the filler fills the hollow. Both procedures are planned in the same session.",
      },
      {
        question: "How long does the effect last?",
        answer:
          "From six to eighteen months depending on the product, the area treated and your metabolism. Very mobile areas, such as the lips, are resorbed more quickly.",
      },
    ],
    seo: {
      title: "Hyaluronic acid injections in Monastir",
      description:
        "Hyaluronic acid injections: facial volume filling, technique, duration of the effect and risks. Aesthetic medicine in Monastir.",
    },
  },
  {
    slug: "prp",
    category: "medecine-esthetique",
    title: "PRP (platelet-rich plasma)",
    excerpt:
      "PRP uses the patient's platelets to stimulate tissue repair: face, scalp, joints.",
    image: "/images/prp.webp",
    imageAlt:
      "Preparation of an aesthetic medicine treatment with platelet-rich plasma",
    featured: false,
    practical: {
      duration: "45 to 60 minutes",
      anesthesia: "Topical anaesthetic cream for the face",
      setting: "Practice, no hospital stay",
      results:
        "Progressive improvement in skin quality over 3 to 6 months",
    },
    sections: [
      {
        id: "overview",
        title: "Overview",
        paragraphs: [
          "PRP (platelet-rich plasma) is a regenerative medicine technique that uses the patient's plasma, concentrated in platelets and growth factors. It is applied by injection or by microneedling.",
          "In aesthetics, it aims to improve the quality of the skin — firmness, radiance, the appearance of the pores — of the face and the scalp. Its use in other indications, such as traumatology or osteoarthritis, falls under a different framework.",
        ],
      },
      {
        id: "intervention",
        title: "What the procedure involves",
        paragraphs: [
          "A sample of venous blood is taken, then centrifuged in order to isolate the platelet-rich plasma. This is then injected or applied by microneedling depending on the indication.",
        ],
        list: [
          "Blood sample and centrifugation",
          "Activation of the plasma and separation of the layers",
          "Intradermal injection or microneedling of the treated area",
          "Protocol of spaced-out sessions depending on the indication",
        ],
      },
      {
        id: "indications",
        title: "Indications",
        list: [
          "Loss of firmness and quality of the facial skin",
          "Dull complexion, greyish tone and visible pores",
          "Improvement of skin texture and of healing",
          "Support for hair regrowth alongside a graft",
          "Superficial blemishes of the complexion",
        ],
      },
      {
        id: "consultation",
        title: "The consultation",
        paragraphs: [
          "The consultation checks for the absence of contraindications (haemostasis disorder, certain blood diseases, fever, pregnancy) and determines the number of sessions.",
          "It is a treatment of progressive efficacy: the result builds over several months, and the progress must be assessed in the long term.",
        ],
      },
      {
        id: "preparation",
        title: "Preparation and aftercare",
        list: [
          "Good hydration on the evening before the session",
          "Stopping aspirin and anti-inflammatories on medical advice",
          "Avoiding alcohol and intense sport for 24 hours beforehand",
          "SPF 50 sunscreen on the days that follow",
        ],
      },
      {
        id: "recovery",
        title: "Recovery",
        paragraphs: [
          "The post-operative course is simple: redness, slight swelling and sometimes small spots of blood on the treated area. Normal activities can resume the same day.",
          "One to three sessions spaced four to six weeks apart are generally needed, followed by periodic maintenance.",
        ],
      },
      {
        id: "risks",
        title: "Risks and limits",
        paragraphs: [
          "PRP uses the patient's own blood: the risk of infection is very low. The usual side effects are redness, swelling, slight pain and rare bruising.",
          "The limits come mainly from the variability of the response: some people react very little. PRP does not replace a facelift and does not treat excess skin.",
        ],
        list: [
          "Response that varies from one patient to another",
          "Bruising and moderate swelling at the injection points",
          "Rare allergic reaction to the constituents of the collection tube",
          "Progressive results requiring several sessions",
        ],
      },
    ],
    faqs: [
      {
        question: "Does PRP have side effects?",
        answer:
          "The side effects are minimal: redness, slight swelling and sometimes small spots of blood at the puncture sites. Since the product comes from the patient, the risk of an allergic reaction is very low.",
      },
      {
        question: "How many sessions should I plan for?",
        answer:
          "Generally one to three sessions spaced four to six weeks apart, depending on the condition of the skin and the objective set. A maintenance rhythm can then be discussed.",
      },
      {
        question: "Is PRP painful?",
        answer:
          "The puncture of the wrist is comparable to a blood test. Application on the face by microneedling or by injection is moderately sensitive; an anaesthetic cream is systematically offered.",
      },
      {
        question: "Can PRP replace a surgical procedure?",
        answer:
          "No. PRP improves the quality of the tissues but neither repositions nor removes excess tissue. It is often used alongside surgery or as part of an aesthetic medicine treatment.",
      },
    ],
    seo: {
      title: "PRP and platelet-rich plasma in Monastir",
      description:
        "PRP treatment: aesthetic indications, how the session unfolds, number of sessions and limits. Dr Mehdi Ben Aicha, Monastir.",
    },
  },
  {
    slug: "mesotherapie",
    category: "medecine-esthetique",
    title: "Mesotherapy",
    excerpt:
      "Mesotherapy injects active substances into the superficial layers to hydrate and revive the epidermis.",
    image: "/images/mesotherapie.webp",
    imageAlt:
      "Mesotherapy session in an aesthetic medicine practice",
    featured: false,
    practical: {
      duration: "30 to 45 minutes",
      anesthesia: "Anaesthetic cream",
      setting: "Practice, no hospital stay",
      results:
        "Radiance and hydration visible from the 2nd or 3rd session",
    },
    sections: [
      {
        id: "overview",
        title: "Overview",
        paragraphs: [
          "Mesotherapy is a superficial skin injection technique that consists in depositing small quantities of active substances (hyaluronic acid, vitamins, antioxidant actives) in the superficial dermis.",
          "It is mainly indicated for hydration, complexion radiance and superficial skin preparation. Its efficacy depends on the quality of the products used and on the regularity of the treatment.",
        ],
      },
      {
        id: "intervention",
        title: "What the procedure involves",
        paragraphs: [
          "The skin is cleansed, then micro-injections are performed with an automatic injector, in a regular grid or tracing lines.",
          "A soothing mask and sun protection are generally applied in the immediate post-operative period.",
        ],
        list: [
          "Skin diagnosis and choice of the cocktail of active ingredients",
          "Micro-injections in a grid or tracing lines",
          "Soothing mask and hydration after the session",
          "Protocol of spaced-out sessions then maintenance",
        ],
      },
      {
        id: "indications",
        title: "Indications",
        list: [
          "Dull, dehydrated and devitalised skin",
          "Loss of radiance linked to ageing or to sun exposure",
          "Appearance of the pores and of the skin texture",
          "Preparation of the skin before other treatments",
          "An added session between two aesthetic medicine treatments",
        ],
      },
      {
        id: "consultation",
        title: "The consultation",
        paragraphs: [
          "Analysis of the skin — type, hydration, sensitivity, sun exposure — determines the choice of active ingredients and the frequency of the sessions.",
          "The practitioner explains what mesotherapy can bring, what it cannot do, and the benefit of combining it with other treatments.",
        ],
      },
      {
        id: "preparation",
        title: "Preparation and aftercare",
        list: [
          "Stopping aspirin and anti-inflammatories the evening before",
          "Avoiding make-up and aggressive skin care for 24 hours",
          "SPF 50 sun protection on the following days",
          "Avoiding alcohol and sport for 24 hours",
        ],
      },
      {
        id: "recovery",
        title: "Recovery",
        paragraphs: [
          "The session is short and normal activities can resume immediately. Redness, slight swelling and small spots of blood may persist for a few hours.",
          "A series of three to six sessions spaced three to four weeks apart is usually recommended, followed by maintenance.",
        ],
      },
      {
        id: "risks",
        title: "Risks and limits",
        paragraphs: [
          "The risks are low: redness, swelling, rare bruising, local sensitivity. Allergic reactions to the injected products are possible and must be reported immediately.",
          "Mesotherapy does not replace aesthetic surgery procedures and does not treat skin laxity.",
        ],
        list: [
          "Allergic reactions to the active ingredients used",
          "Limited effect on laxity and on loss of volume",
          "Need for a maintenance treatment",
          "Results that vary depending on the skin type",
        ],
      },
    ],
    faqs: [
      {
        question: "Is mesotherapy painful?",
        answer:
          "The micro-injections are sensitive but bearable. An anaesthetic cream is applied before the session. Redness and slight swelling generally disappear within a few hours.",
      },
      {
        question: "When are the results visible?",
        answer:
          "Radiance and hydration generally improve from the second or third session. A course of three to six sessions is usually recommended for a lasting result.",
      },
      {
        question: "Can it be combined with PRP?",
        answer:
          "Yes, and the combination is frequent: PRP acts deeply on the quality of the tissues, mesotherapy hydrates and revives the complexion. The protocol is adapted during the consultation.",
      },
      {
        question: "Do the results last?",
        answer:
          "They do last if the maintenance rhythm is respected and if sun protection is ensured. Without maintenance, the effect fades within a few months.",
      },
    ],
    seo: {
      title: "Mesotherapy in Monastir",
      description:
        "Mesotherapy: principle, active ingredients used, number of sessions, indications and limits. Aesthetic medicine in Monastir, Dr Mehdi Ben Aicha.",
    },
  },
  {
    slug: "lipofilling-regeneratif",
    category: "medecine-esthetique",
    title: "Regenerative lipofilling",
    excerpt:
      "The regenerative version of lipofilling: the patient's fat is processed then applied in a fine layer to revitalise the skin.",
    image: "/images/lipofilling-regeneratif.webp",
    imageAlt:
      "Regenerative treatment of the facial skin",
    featured: false,
    practical: {
      duration: "1 to 2 hours",
      anesthesia: "Local anaesthesia with sedation",
      setting: "Operating theatre, outpatient",
      results:
        "Improvement in skin quality over 3 to 6 months",
    },
    sections: [
      {
        id: "overview",
        title: "Overview",
        paragraphs: [
          "Regenerative lipofilling takes up the principle of lipofilling — taking fat from the patient — but in a logic of skin care rather than filling. The fat is degreased, crushed or mixed, then applied in a very fine layer.",
          "The aim is to improve the quality of the tissues: firmness, texture, radiance and the appearance of certain scars. It is a regenerative medicine approach whose results build up progressively.",
        ],
      },
      {
        id: "intervention",
        title: "What the procedure involves",
        paragraphs: [
          "The fat is taken by gentle aspiration, then prepared according to the technique chosen. It is applied by very superficial micro-injections.",
        ],
        list: [
          "Harvesting and preparation of the patient's fat",
          "Application in a fine layer on the treated area",
          "Massage and modelling for an even distribution",
          "Protocol of spaced-out sessions depending on the response",
        ],
      },
      {
        id: "indications",
        title: "Indications",
        list: [
          "Thin, slack skin or skin altered by ageing",
          "Appearance of superficial scars",
          "Improvement of the quality of the complexion and of the texture",
          "Recovery after an aesthetic surgery procedure",
          "Complement to a filling lipofilling",
        ],
      },
      {
        id: "consultation",
        title: "The consultation",
        paragraphs: [
          "The consultation specifies the areas to treat, the quality of the skin and the number of sessions required. The practitioner emphasises that this approach acts on the quality of the tissues and not on their position.",
        ],
      },
      {
        id: "preparation",
        title: "Preparation and aftercare",
        list: [
          "Pre-operative workup and anaesthesia consultation",
          "Stopping aspirin and anticoagulants on medical advice",
          "Smoking cessation to optimise the quality of the skin",
          "Wearing a compression garment after the procedure",
        ],
      },
      {
        id: "recovery",
        title: "Recovery",
        paragraphs: [
          "The post-operative course involves redness, moderate swelling and possible bruising for a few days. Return to work is possible quickly.",
          "The improvement in skin quality is noticeable from the second or third month and continues over several months.",
        ],
      },
      {
        id: "risks",
        title: "Risks and limits",
        paragraphs: [
          "The risks are those of an aspiration and injection procedure: haematoma, infection, pain and bruising. Progressive resorption is the rule.",
          "The limits come from the variability of the biological response: some skins respond better than others. A series of sessions is generally needed.",
        ],
        list: [
          "Response that varies according to the skin type",
          "Progressive resorption of the injected products",
          "Local sensitivity and transient redness",
          "Need for several sessions for a clear result",
        ],
      },
    ],
    faqs: [
      {
        question: "What is the difference from a filling lipofilling?",
        answer:
          "A filling lipofilling aims to restore volume: the fat is injected in sufficient quantity to change the relief. Regenerative lipofilling targets the quality of the skin: the fat is applied in a very fine layer and in reduced quantity.",
      },
      {
        question: "Are the results quickly visible?",
        answer:
          "The improvement in radiance and texture generally appears from the second or third month. The result continues to evolve over several months.",
      },
      {
        question: "How many sessions should I plan for?",
        answer:
          "A protocol of three to four sessions spaced six to eight weeks apart is frequently proposed, depending on the initial condition of the skin.",
      },
      {
        question: "Is there a risk of rejection?",
        answer:
          "No, the product comes from the patient himself. The usual complications are local and transient: redness, swelling and bruising.",
      },
    ],
    seo: {
      title: "Regenerative lipofilling in Monastir",
      description:
        "Regenerative lipofilling: preparation of autologous fat to improve the quality of the skin. Dr Mehdi Ben Aicha, Monastir.",
    },
  },
  {
    slug: "peelings-medicaux",
    category: "medecine-esthetique",
    title: "Medical peels",
    excerpt:
      "Medical peels renew the epidermis to a controlled depth, treating complexion, texture and blemishes.",
    image: "/images/peelings-medicaux.webp",
    imageAlt:
      "Medical peeling treatment in an aesthetic practice",
    featured: false,
    practical: {
      duration: "20 to 45 minutes",
      anesthesia: "Topical anaesthetic cream if needed",
      setting: "Practice, no hospital stay",
      results:
        "Renewed, radiant skin in 7 to 14 days",
    },
    sections: [
      {
        id: "overview",
        title: "Overview",
        paragraphs: [
          "A medical peel is a controlled application of an acid, or a combination of acids, to the skin in order to provoke exfoliation and regeneration. It differs from a cosmetic peel by the depth of its action and by its medical framework.",
          "Depending on the agent used, it may be very superficial (glycolic, lactic), superficial (salicylic acid, Jessner) or medium. The choice depends on the skin, the objective and the time of year.",
        ],
      },
      {
        id: "intervention",
        title: "What the procedure involves",
        paragraphs: [
          "The skin is cleansed and make-up removed, then the acid is applied in a controlled way. The duration of exposure is monitored to the minute, and the product is neutralised or removed according to the protocol.",
          "A supportive dermo-cosmetic treatment is prescribed for the recovery phase.",
        ],
        list: [
          "Skin diagnosis and choice of the depth of the peel",
          "Controlled application of the acid and monitoring of the exposure time",
          "Neutralisation or removal of the product according to the protocol",
          "Prescription of recovery care and sun protection",
        ],
      },
      {
        id: "indications",
        title: "Indications",
        list: [
          "Dull complexion, dirty and irregular skin",
          "Acne, comedones and post-inflammatory marks",
          "Superficial pigmentation and sunspots",
          "Fine lines and irregular skin texture",
          "Keratosis pilaris and roughness of the skin",
        ],
      },
      {
        id: "consultation",
        title: "The consultation",
        paragraphs: [
          "Analysis of the skin (type, phototype, sensitivity, sun exposure) is decisive. Certain skin types, in particular darker ones, require specific precautions.",
          "The practitioner explains the depth of the peel, the recovery time, the care protocol and the importance of sun protection.",
        ],
      },
      {
        id: "preparation",
        title: "Preparation and aftercare",
        list: [
          "Stopping retinoids and irritating actives 5 to 7 days beforehand",
          "SPF 50 sun protection in the weeks before and after",
          "No waxing or hair removal in the treated area",
          "Avoiding the sun and tanning cabins",
        ],
      },
      {
        id: "recovery",
        title: "Recovery",
        paragraphs: [
          "The skin turns red and becomes uncomfortable during the first hours, then peels for three to seven days. Deeper peels may cause oozing for a few days.",
          "The complexion improves from the 7th day and the radiance is clear between the 10th and the 14th day. A series of sessions spaced three to four weeks apart is often recommended.",
        ],
      },
      {
        id: "risks",
        title: "Risks and limits",
        paragraphs: [
          "The risks include chemical burns in the event of an incorrect dosage, infection, abnormal healing, hyperpigmentation or hypopigmentation, which are more common on darker skin.",
          "A peel should never be performed without a skin diagnosis: excessive use, or use on unprepared skin, exposes to complications. Sun exposure straight after a peel is the main cause of spots.",
        ],
        list: [
          "Reactive hyperpigmentation, particularly on matte skin",
          "Prolonged healing and risk of infection",
          "Contraindication during pregnancy for certain acids",
          "Progressive result requiring several sessions",
        ],
      },
    ],
    faqs: [
      {
        question: "Is a medical peel painful?",
        answer:
          "A burning and warm sensation is felt during the application. It is moderate and controlled by the protocol. The skin remains sensitive for the hours that follow.",
      },
      {
        question: "Can you go out in the sun after a peel?",
        answer:
          "It is not advisable to expose the area to the sun after a peel. Very superficial peels can be carried out, but rigorous sun protection is indispensable for several months.",
      },
      {
        question: "How many sessions are needed?",
        answer:
          "Generally three to six sessions spaced three to four weeks apart, depending on the indication. The improvement is progressive and is appreciated over the whole series.",
      },
      {
        question: "Does the result last?",
        answer:
          "The risk of recurrence exists if sun protection is not rigorous. The peel stimulates skin renewal: daily sun exposure cancels out much of the benefit obtained.",
      },
    ],
    seo: {
      title: "Medical peels in Monastir",
      description:
        "Medical peels: depths, indications, recovery and sun precautions. Aesthetic medicine in Monastir, Dr Mehdi Ben Aicha.",
    },
  },
];

export default procedures;
