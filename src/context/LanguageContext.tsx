"use client";
import React, { createContext, useContext, useState, ReactNode } from "react";
import { hiDict } from "@/i18n/dict";

type LanguageContextType = {
  lang: "en" | "hi";
  toggleLang: () => void;
  t: (key: string) => string;
};

const LanguageContext = createContext<LanguageContextType>({
  lang: "en",
  toggleLang: () => {},
  t: (key) => key,
});

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLang] = useState<"en" | "hi">("en");

  const toggleLang = () => setLang((prev) => (prev === "en" ? "hi" : "en"));

  const t = (key: string) => {
    if (lang === "en") return key;
    return hiDict[key] || key; // Fallback to English key if Hindi not found
  };

  return (
    <LanguageContext.Provider value={{ lang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
