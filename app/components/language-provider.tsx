"use client";

import { createContext, useContext, useEffect, useState } from "react";
import type { Language } from "../site-data";

const LanguageContext = createContext<{ language: Language; setLanguage: (language: Language) => void }>({ language: "en", setLanguage: () => undefined });

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>("en");
  useEffect(() => { const saved = window.localStorage.getItem("dylanlong-language"); if (saved === "en" || saved === "zh") window.setTimeout(() => setLanguage(saved), 0); }, []);
  useEffect(() => { window.localStorage.setItem("dylanlong-language", language); document.documentElement.lang = language === "en" ? "en" : "zh-CN"; }, [language]);
  return <LanguageContext.Provider value={{ language, setLanguage }}>{children}</LanguageContext.Provider>;
}

export function useLanguage() { return useContext(LanguageContext); }
