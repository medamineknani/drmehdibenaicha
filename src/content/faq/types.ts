export type FaqCategoryKey =
  | "first-consultation"
  | "surgery"
  | "aesthetic-medicine"
  | "preparation"
  | "recovery"
  | "follow-up"
  | "booking";

export type FaqEntry = {
  category: FaqCategoryKey;
  question: string;
  answer: string;
};

export type FaqCategory = {
  key: FaqCategoryKey;
  label: string;
};
