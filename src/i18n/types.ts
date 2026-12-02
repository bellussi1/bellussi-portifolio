export type Locale = "pt" | "en";

export interface Dictionary {
  meta: {
    title: string;
    description: string;
    ogAlt: string;
    langTag: "pt-BR" | "en";
    ogLocale: "pt_BR" | "en_US";
    ogLocaleAlternate: "en_US" | "pt_BR";
  };
  a11y: {
    skipToContent: string;
    mainNav: string;
    switchToPt: string;
    switchToEn: string;
    themeToggleDark: string;
    themeToggleLight: string;
    openMenu: string;
    closeMenu: string;
    mobileNav: string;
    brandHome: string;
    emailCopied: string;
  };
  nav: {
    atlas: string;
    experience: string;
    work: string;
    approach: string;
    about: string;
    contact: string;
  };
  hero: {
    artworkLabel: string;
    titleFirst: string;
    titleSecond: string;
    titleAccent: string;
    description: string;
    cta: string;
    caseStudy: string;
  };
  atlas: {
    fullImage: string;
    closeAnswer: string;
    tourOpen: string;
    title: string;
  };
  experience: {
    confidentiality: string;
    title: string;
  };
  work: {
    title: string;
  };
  approach: {
    title: string;
  };
  about: {
    location: string;
    lead: string;
    career: string;
    independentWork: string;
    educationLabel: string;
    educationTitle: string;
    educationDetails: string;
    languagesLabel: string;
    languagesTitle: string;
    languagesDetails: string;
    linkedinCta: string;
    title: string;
  };
  contact: {
    title: string;
    description: string;
    emailCta: string;
    resume: string;
    copyEmail: string;
  };
  footer: {
    cvPt: string;
    cvEn: string;
  };
}
