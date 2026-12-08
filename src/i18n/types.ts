/**
 * Shape of every UI dictionary. The three locales (fr / ar / en) must all
 * satisfy this interface, which guarantees nothing is missing in a language.
 */

import type { Locale } from "./locales";

export type Dictionary = {
  locale: Locale;
  dir: "ltr" | "rtl";
  htmlLang: string;
  /** Name of the language written in the language itself. */
  languageName: string;
  /** Short badge used in the language switcher. */
  languageShort: string;

  nav: {
    home: string;
    about: string;
    specialties: string;
    gallery: string;
    faq: string;
    contact: string;
    menu: string;
    closeMenu: string;
    openMenu: string;
    language: string;
    appointment: string;
    primaryLabel: string;
  };

  common: {
    appointment: string;
    bookAppointment: string;
    requestAppointment: string;
    callNow: string;
    whatsapp: string;
    emailUs: string;
    learnMore: string;
    discoverSpecialties: string;
    viewAll: string;
    allProcedures: string;
    backToSpecialties: string;
    backToProcedures: string;
    previous: string;
    next: string;
    loading: string;
    errorTitle: string;
    errorText: string;
    retry: string;
    notFoundTitle: string;
    notFoundText: string;
    goHome: string;
    phone: string;
    address: string;
    hours: string;
    closed: string;
    minutesRead: string;
    medicallyReviewed: string;
    educationalNotice: string;
    onThisPage: string;
    relatedProcedures: string;
    otherCategories: string;
    breadcrumbHome: string;
    breadcrumbSpecialties: string;
    scrollDown: string;
    copyright: string;
    allRights: string;
    legalNotice: string;
    privacyPolicy: string;
    sitemap: string;
    builtWith: string;
  };

  hero: {
    eyebrow: string;
    title: string;
    highlight: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    scroll: string;
  };

  home: {
    introEyebrow: string;
    introTitle: string;
    introBody: string;
    introLink: string;
    specialtiesEyebrow: string;
    specialtiesTitle: string;
    specialtiesBody: string;
    featuredEyebrow: string;
    featuredTitle: string;
    featuredBody: string;
    qualificationsEyebrow: string;
    qualificationsTitle: string;
    qualificationsBody: string;
    approachEyebrow: string;
    approachTitle: string;
    approachBody: string;
    clinicEyebrow: string;
    clinicTitle: string;
    clinicBody: string;
    faqEyebrow: string;
    faqTitle: string;
    faqBody: string;
    faqLink: string;
    contactEyebrow: string;
    contactTitle: string;
    contactBody: string;
    statSurgery: string;
    statParis: string;
    statSpecialties: string;
    statYears: string;
  };

  approach: { title: string; description: string }[];

  about: {
    eyebrow: string;
    title: string;
    introTitle: string;
    introBody: string[];
    educationTitle: string;
    educationBody: string;
    diplomasTitle: string;
    diplomas: string[];
    trainingTitle: string;
    training: { title: string; description: string }[];
    publicationsTitle: string;
    publicationsBody: string;
    experienceTitle: string;
    experience: { title: string; description: string }[];
    philosophyTitle: string;
    philosophyBody: string[];
    ctaTitle: string;
    ctaBody: string;
  };

  specialties: {
    eyebrow: string;
    title: string;
    body: string;
    proceduresCount: string;
    exploreCategory: string;
    aboutCategory: string;
    relatedProcedures: string;
    noProcedures: string;
  };

  procedure: {
    onThisPage: string;
    overview: string;
    indications: string;
    consultation: string;
    preparation: string;
    recovery: string;
    risks: string;
    faq: string;
    practical: string;
    duration: string;
    anesthesia: string;
    setting: string;
    results: string;
    disclaimer: string;
    nextProcedure: string;
    categoriesEyebrow: string;
    categoriesTitle: string;
    categoriesBody: string;
    everyCategory: string;
    featuredProcedures: string;
  };

  gallery: {
    eyebrow: string;
    title: string;
    body: string;
    categories: { key: string; label: string }[];
    empty: string;
    noticeTitle: string;
    noticeBody: string;
    openImage: string;
  };

  faq: {
    eyebrow: string;
    title: string;
    body: string;
    categories: { key: string; label: string }[];
    stillQuestions: string;
    stillQuestionsBody: string;
    contactCta: string;
  };

  contact: {
    eyebrow: string;
    title: string;
    body: string;
    detailsTitle: string;
    addressTitle: string;
    addressBody: string;
    hoursTitle: string;
    mapTitle: string;
    mapNote: string;
    directions: string;
    formTitle: string;
    formBody: string;
    form: {
      name: string;
      namePlaceholder: string;
      phone: string;
      phonePlaceholder: string;
      email: string;
      emailPlaceholder: string;
      subject: string;
      subjectPlaceholder: string;
      message: string;
      messagePlaceholder: string;
      consent: string;
      submit: string;
      submitting: string;
      successTitle: string;
      successBody: string;
      errorTitle: string;
      errorBody: string;
      required: string;
      invalidEmail: string;
      invalidPhone: string;
      tooShort: string;
      consentRequired: string;
      privacyLink: string;
      optional: string;
    };
  };

  legal: {
    privacyTitle: string;
    privacyUpdated: string;
    legalTitle: string;
    sections: { title: string; body: string }[];
  };
};
