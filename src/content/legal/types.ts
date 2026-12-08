export type LegalSection = {
  title: string;
  body: string;
};

export type LegalDocument = {
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
};
