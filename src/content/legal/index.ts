import type { Locale } from "@/i18n";
import type { LegalDocument } from "./types";
import {
  legalNotice as frNotice,
  privacyPolicy as frPrivacy,
} from "./fr";
import {
  legalNotice as arNotice,
  privacyPolicy as arPrivacy,
} from "./ar";
import {
  legalNotice as enNotice,
  privacyPolicy as enPrivacy,
} from "./en";

export type { LegalDocument, LegalSection } from "./types";

const notices: Record<Locale, LegalDocument> = {
  fr: frNotice,
  ar: arNotice,
  en: enNotice,
};

const policies: Record<Locale, LegalDocument> = {
  fr: frPrivacy,
  ar: arPrivacy,
  en: enPrivacy,
};

export function getLegalNotice(locale: Locale): LegalDocument {
  return notices[locale] ?? notices.fr;
}

export function getPrivacyPolicy(locale: Locale): LegalDocument {
  return policies[locale] ?? policies.fr;
}
