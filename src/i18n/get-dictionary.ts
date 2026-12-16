import "server-only";
import type { Locale } from "./config";
import type { Dictionary } from "./dictionaries/types";
import vi from "./dictionaries/vi";
import en from "./dictionaries/en";

const dictionaries: Record<Locale, Dictionary> = { vi, en };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
