"use client";

import { createContext, useContext, useState, useEffect } from "react";
import en from "@/translations/en";
import th from "@/translations/th";

type Lang = "en" | "th";

// Shared translation shape — string values only, so both en and th satisfy it
type TranslationShape = {
  [K in keyof typeof en]: {
    [J in keyof (typeof en)[K]]: string;
  };
};

interface LanguageContextType {
  lang: Lang;
  toggleLang: () => void;
  t: TranslationShape;
}

const LanguageContext = createContext<LanguageContextType | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");

  useEffect(() => {
    const saved = localStorage.getItem("lang") as Lang;
    if (saved === "en" || saved === "th") setLang(saved);
  }, []);

  const toggleLang = () => {
    const next = lang === "en" ? "th" : "en";
    setLang(next);
    localStorage.setItem("lang", next);
  };

  const t = (lang === "en" ? en : th) as TranslationShape;

  return (
    <LanguageContext.Provider value={{ lang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLang must be used within LanguageProvider");
  return ctx;
}
