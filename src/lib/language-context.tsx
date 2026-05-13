"use client";

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { languages, type Language, type Translations } from "./translations";
import translations from "./translations";

const LANGUAGE_STORAGE_KEY = "aura-language";

function isLanguage(value: string | null): value is Language {
  return languages.includes(value as Language);
}

interface LanguageContextType {
  lang: Language;
  t: Translations;
  setLang: (lang: Language) => void;
}

const LanguageContext = createContext<LanguageContextType>({
  lang: "en",
  t: translations.en,
  setLang: () => {},
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>("en");

  useEffect(() => {
    const queryLang = new URLSearchParams(window.location.search).get("lang");
    const storedLang = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    const nextLang = isLanguage(queryLang) ? queryLang : storedLang;

    if (isLanguage(nextLang)) {
      setLangState(nextLang);
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((newLang: Language) => {
    setLangState(newLang);
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, newLang);

    const url = new URL(window.location.href);
    url.searchParams.set("lang", newLang);

    if (window.location.href !== url.toString()) {
      window.history.replaceState({}, "", `${url.pathname}${url.search}${url.hash}`);
    }
  }, []);

  return (
    <LanguageContext.Provider
      value={{ lang, t: translations[lang], setLang }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
