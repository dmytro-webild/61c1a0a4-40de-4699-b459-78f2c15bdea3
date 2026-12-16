import { createContext } from "react";
import type { Language, LanguageOption } from "./translations";
import { translations } from "./translations";

export type TranslationType = typeof translations.en;

export interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: TranslationType;
  options: LanguageOption[];
}

export const LanguageContext = createContext<LanguageContextType | undefined>(undefined);
