"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import type {
  Language,
  Translation,
  TranslationContextType,
} from "@/types/translation";

const TranslationContext = createContext<TranslationContextType | undefined>(
  undefined
);

interface TranslationProviderProps {
  children: ReactNode;
  initialLanguage?: string;
}

export function TranslationProvider({
  children,
  initialLanguage = "tr",
}: TranslationProviderProps) {
  const [currentLanguage, setCurrentLanguage] = useState<Language | null>(null);
  const [languages, setLanguages] = useState<Language[]>([]);
  const [translations, setTranslations] = useState<Translation>({});
  const [isLoading, setIsLoading] = useState(true);

  // Dilleri ve çevirileri yükle
  const loadLanguagesAndTranslations = async (languageCode: string) => {
    try {
      setIsLoading(true);

      // Tüm aktif dilleri getir
      const langsResponse = await fetch("/api/languages");
      const langsData = await langsResponse.json();

      if (langsData.languages) {
        setLanguages(langsData.languages);

        // Mevcut dili bul
        let currentLang = langsData.languages.find(
          (l: Language) => l.code === languageCode
        );

        // Bulunamazsa default dili al
        if (!currentLang) {
          currentLang =
            langsData.languages.find((l: Language) => l.isDefault) ||
            langsData.languages[0];
        }

        setCurrentLanguage(currentLang);

        // Seçili dil için çevirileri getir
        const transResponse = await fetch(
          `/api/translations?lang=${currentLang.code}`
        );
        const transData = await transResponse.json();

        if (transData.translations) {
          setTranslations(transData.translations);
        }
      }
    } catch (error) {
      console.error("Dil yükleme hatası:", error);
    } finally {
      setIsLoading(false);
    }
  };

  // İlk yükleme
  useEffect(() => {
    // LocalStorage'dan kayıtlı dili kontrol et
    const savedLanguage =
      typeof window !== "undefined" ? localStorage.getItem("language") : null;
    loadLanguagesAndTranslations(savedLanguage || initialLanguage);
  }, [initialLanguage]);

  // Dil değiştir
  const setLanguage = (code: string) => {
    const newLanguage = languages.find((l) => l.code === code);
    if (newLanguage) {
      setCurrentLanguage(newLanguage);
      loadLanguagesAndTranslations(code);
      if (typeof window !== "undefined") {
        localStorage.setItem("language", code);
      }
    }
  };

  // Çeviri fonksiyonu
  const t = (key: string, fallback?: string): string => {
    return translations[key] || fallback || key;
  };

  const value: TranslationContextType = {
    currentLanguage: currentLanguage || {
      id: "",
      code: initialLanguage,
      name: "",
      nativeName: "",
      flagEmoji: "🌐",
      isDefault: true,
      isActive: true,
      sortOrder: 0,
    },
    languages,
    translations,
    setLanguage,
    t,
    isLoading,
  };

  return (
    <TranslationContext.Provider value={value}>
      {children}
    </TranslationContext.Provider>
  );
}

// Hook
export function useTranslation() {
  const context = useContext(TranslationContext);
  if (context === undefined) {
    throw new Error("useTranslation must be used within a TranslationProvider");
  }
  return context;
}
