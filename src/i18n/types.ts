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
    languageGroup: string;
    switchToPt: string;
    switchToEn: string;
    themeToggleDark: string;
    themeToggleLight: string;
    openMenu: string;
    closeMenu: string;
    mobileNav: string;
    brandHome: string;
    copyEmailLabel: string;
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
    eyebrow: string;
    titleFirst: string;
    titleSecond: string;
    titleAccent: string;
    description: string;
    cta: string;
    resume: string;
    location: string;
    since: string;
    metaProfile: string;
    metaBase: string;
    metaWeb: string;
    visualCaption: string;
    visualWindowStatus: string;
    visualWindowTech: string;
    visualTag: string;
    trajectoryLabel: string;
    credentialNote: string;
  };
  atlas: {
    sectionIndex: string;
    label: string;
    titleLine1: string;
    titleLine2: string;
    tourOpen: string;
  };
  experience: {
    sectionIndex: string;
    label: string;
    titleLine1: string;
    titleLine2: string;
    tableAria: string;
    colPeriod: string;
    colOrganization: string;
    colContribution: string;
    confidentiality: string;
  };
  work: {
    sectionIndex: string;
    label: string;
    titleLine1: string;
    titleLine2: string;
  };
  approach: {
    sectionIndex: string;
    label: string;
    titleLine1: string;
    titleLine2: string;
  };
  about: {
    sectionIndex: string;
    label: string;
    titlePrefix: string;
    titleName: string;
    location: string;
    lead: string;
    body: string;
    learning: string;
    educationLabel: string;
    educationTitle: string;
    educationDetails: string;
    languagesLabel: string;
    languagesTitle: string;
    languagesDetails: string;
    linkedinCta: string;
  };
  contact: {
    sectionIndex: string;
    label: string;
    note: string;
    titleFirst: string;
    titleAccent: string;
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
