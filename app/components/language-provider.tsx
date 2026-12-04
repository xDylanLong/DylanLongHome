"use client";

import { createContext, useContext, useEffect, useState } from "react";
import type { Language } from "../site-data";

const storageKey = "dylanlong-language";
const LanguageContext = createContext<{ language: Language; setLanguage: (language: Language) => void }>({
  language: "en",
  setLanguage: () => undefined,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, updateLanguage] = useState<Language>("en");

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      try {
        if (window.localStorage.getItem(storageKey) === "zh") updateLanguage("zh");
      } catch {
        // Reading the saved setting is optional.
      }
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    document.documentElement.lang = language === "en" ? "en" : "zh-CN";
  }, [language]);

  function setLanguage(next: Language) {
    updateLanguage(next);
    try {
      window.localStorage.setItem(storageKey, next);
    } catch {
      // The language still changes for this visit.
    }
  }

  return <LanguageContext.Provider value={{ language, setLanguage }}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  return useContext(LanguageContext);
}
