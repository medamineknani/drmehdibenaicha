import type { FaqCategory, FaqEntry } from "./types";

export const faqCategories: FaqCategory[] = [
  { key: "first-consultation", label: "First consultation" },
  { key: "surgery", label: "Surgery" },
  { key: "aesthetic-medicine", label: "Aesthetic medicine" },
  { key: "preparation", label: "Preparation" },
  { key: "recovery", label: "Recovery" },
  { key: "follow-up", label: "Follow-up" },
  { key: "booking", label: "Booking an appointment" },
];

export const faqs: FaqEntry[] = [
  {
    category: "first-consultation",
    question: "What happens during a first consultation?",
    answer:
      "It starts with listening to your request, followed by a complete clinical examination. The surgeon then sets out the possible solutions, their limits, the expected preparation and the recovery time. No decision is taken during that first appointment.",
  },
  {
    category: "first-consultation",
    question: "Do I need a medical workup before coming?",
    answer:
      "A pre-operative workup is systematically requested before any surgical procedure. It is carried out at the practice or in the facility of your choice, depending on the procedure.",
  },
  {
    category: "surgery",
    question: "Where are the procedures performed?",
    answer:
      "Day-surgery procedures are carried out in the operating theatre, while more extensive interventions require a short hospital stay. The exact location is confirmed before each procedure.",
  },
  {
    category: "surgery",
    question: "Is a procedure always final?",
    answer:
      "No. Results evolve over several months, and some procedures may require an adjustment or a revision. That possibility is explained from the very first consultation.",
  },
  {
    category: "aesthetic-medicine",
    question: "Are injections painful?",
    answer:
      "An anaesthetic cream is usually applied before the procedure. A slight discomfort may be felt, but it remains brief, and you can resume your activities straight away in most cases.",
  },
  {
    category: "aesthetic-medicine",
    question: "How often are maintenance sessions needed?",
    answer:
      "It depends on the product, the area treated and the objective. A maintenance schedule is handed to you at the end of the first session.",
  },
  {
    category: "preparation",
    question: "Does smoking affect healing?",
    answer:
      "Yes, considerably. Smoking reduces skin blood flow and multiplies the risk of complications, especially for flap reconstruction techniques. Stopping before the procedure and throughout recovery is strongly recommended.",
  },
  {
    category: "preparation",
    question: "What should I bring on the day of the procedure?",
    answer:
      "You receive a precise checklist: identification documents, the pre-operative workup, your usual medication, glasses or contact lenses, and comfortable clothing. The team reminds you of the instructions the day before.",
  },
  {
    category: "recovery",
    question: "How long does recovery take?",
    answer:
      "It depends on the procedure. An aesthetic-medicine treatment rarely needs more than a few hours, while orthognathic or reconstructive surgery spans several weeks, with the result settling over months.",
  },
  {
    category: "recovery",
    question: "Is the recovery painful?",
    answer:
      "Pain is usually well controlled with standard analgesia. A take-home treatment is prescribed on discharge, together with monitoring instructions and the signs that should prompt a call.",
  },
  {
    category: "follow-up",
    question: "Which signs should make me call?",
    answer:
      "Fever, increasing pain, bleeding, unusual discharge, spreading redness or a change in the colour of a flap: contact the practice without delay. The details are on the contact page.",
  },
  {
    category: "follow-up",
    question: "Is follow-up included in the fee?",
    answer:
      "The scheduled post-operative appointments are included. Any additional procedure is presented and quoted before it is carried out.",
  },
  {
    category: "booking",
    question: "How do I book an appointment?",
    answer:
      "The quickest option is the form on the contact page. You can also write on WhatsApp or by e-mail. The practice gets back to you to confirm the slot.",
  },
  {
    category: "booking",
    question: "Can I cancel or move my appointment?",
    answer:
      "Yes, of course. Giving short notice frees the slot for another patient. A WhatsApp message or a call is enough.",
  },
  {
    category: "booking",
    question: "Does the practice see patients from abroad?",
    answer:
      "Yes. The practice organises a complete pathway on site and stays reachable remotely for follow-up. Requests are reviewed before a slot is confirmed.",
  },
];
