import type { LegalDocument } from "./types";

export const legalNotice: LegalDocument = {
  title: "Legal notice",
  updated: "Last updated: December 2026",
  intro:
    "This legal notice describes the publisher, the hosting provider and the conditions of use of the website. It applies to every page reachable from this website.",
  sections: [
    {
      title: "Publisher of the website",
      body: "The website is published by Dr Mehdi Ben Aicha, aesthetic surgeon and maxillofacial and reconstructive surgeon, practising on the 2nd floor, Office 2.3, EZZAHRA office complex, Avenue du Combattant Suprême (Route de Kairouan), 5000 Monastir, Tunisia. Contact: contact@drbenaicha.com.",
    },
    {
      title: "Publication director",
      body: "The publication director is Dr Mehdi Ben Aicha. Any request relating to editorial content can be sent by e-mail to the address above.",
    },
    {
      title: "Hosting",
      body: "The website is hosted by Vercel Inc., 440 N Barranca Avenue #4133 Covina, CA 91723, United States.",
    },
    {
      title: "Intellectual property",
      body: "All content published on this website — texts, illustrations, photographs, diagrams and logos — is protected by intellectual property law. Any reproduction, even partial, is prohibited without prior written authorisation, except where the law provides otherwise.",
    },
    {
      title: "Medical scope and absence of medical representation",
      body: "The information published on this website is educational and documentary in nature. It does not constitute personalised medical advice, creates no doctor-patient relationship and cannot replace a consultation. Clinical decisions are taken during the consultation, after the patient has been examined.",
    },
    {
      title: "Links to third-party websites",
      body: "This website may contain links to third-party sites. The publisher exercises no control over them and declines any liability regarding their content or the use of data transmitted to them.",
    },
    {
      title: "Governing law",
      body: "This legal notice is governed by Tunisian law. In the event of a dispute, the courts of Monastir have sole jurisdiction.",
    },
  ],
};

export const privacyPolicy: LegalDocument = {
  title: "Privacy policy",
  updated: "Last updated: December 2026",
  intro:
    "This policy explains which information is collected, why, for how long it is kept and what your rights are.",
  sections: [
    {
      title: "Data controller",
      body: "The data controller is Dr Mehdi Ben Aicha, whose details appear in the legal notice. You may contact him with any question about your personal data.",
    },
    {
      title: "Data collected",
      body: "Only the information you voluntarily enter in the contact form is collected: first and last name, e-mail address, phone number, subject and message content. This form never asks for information relating to your health.",
    },
    {
      title: "Purposes and legal basis",
      body: "This information is used solely to process your appointment request or to answer your question. It is kept for as long as needed to handle the request, then deleted.",
    },
    {
      title: "Recipients",
      body: "Your data is neither sold, nor rented, nor transferred to third parties for commercial purposes. It may be processed by the technical provider in charge of sending the e-mail, who is bound by professional secrecy.",
    },
    {
      title: "Your rights",
      body: "You have the right of access, rectification, opposition and deletion of your data. These rights are exercised by simple e-mail or by post to the practice, together with proof of identity.",
    },
    {
      title: "Cookies",
      body: "This website places no advertising cookie and no third-party tracker. Only technical data strictly necessary for the operation and security of the site may be processed.",
    },
    {
      title: "Retention and security",
      body: "Data is kept for a limited period and protected by appropriate technical measures. No data is transferred to third parties for commercial purposes.",
    },
  ],
};
