"use client";
import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { translate, getProfileValue, Language } from "@/utils/translation";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  getLocalizedValue: (obj: any) => string;
  getProfileValue: (obj: any) => string; // Expose both names for compatibility
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("vi");

  useEffect(() => {
    // Tải ngôn ngữ từ localStorage nếu có
    const savedLanguage = localStorage.getItem("language") as Language;
    if (savedLanguage && (savedLanguage === "vi" || savedLanguage === "en")) {
      setLanguage(savedLanguage);
    }
  }, []);

  useEffect(() => {
    // Lưu ngôn ngữ vào localStorage khi thay đổi
    localStorage.setItem("language", language);
  }, [language]);

  const t = (key: string) => translate(key, language);
  const getLocalizedValue = (obj: any) => getProfileValue(obj, language);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, getLocalizedValue, getProfileValue: getLocalizedValue }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}