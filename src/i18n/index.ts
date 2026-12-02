import { en } from "./en";
import { pt } from "./pt";
import type { Dictionary, Locale } from "./types";

export const dictionaries: Record<Locale, Dictionary> = { pt, en };

export function getDict(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export type { Dictionary, Locale };
