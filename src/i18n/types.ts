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
  a11y: Record<
    | "skipToContent"
    | "mainNav"
    | "switchToPt"
    | "switchToEn"
    | "themeToggleDark"
    | "themeToggleLight"
    | "openMenu"
    | "closeMenu"
    | "mobileNav"
    | "brandHome"
    | "emailCopied",
    string
  >;
  nav: Record<"atlas" | "experience" | "work" | "approach" | "contact", string>;
  hero: Record<"role" | "call" | "projects" | "resume", string>;
  experience: Record<"confidentiality" | "title", string>;
  work: Record<"title", string>;
  approach: Record<"title", string>;
  about: Record<"location" | "educationLabel" | "educationTitle" | "educationDetails", string>;
  contact: Record<"title" | "emailCta" | "resume" | "copyEmail", string>;
  footer: Record<"cvPt" | "cvEn" | "top" | "navLabel" | "resumes", string>;
}
