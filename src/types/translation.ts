export interface Language {
  id: string;
  code: string;
  name: string;
  nativeName: string;
  flagEmoji: string;
  isDefault: boolean;
  isActive: boolean;
  sortOrder: number;
}

export interface Translation {
  [key: string]: string;
}

export interface TranslationContextType {
  currentLanguage: Language;
  languages: Language[];
  translations: Translation;
  setLanguage: (code: string) => void;
  t: (key: string, fallback?: string) => string;
  isLoading: boolean;
}

export interface DynamicContent {
  id: string;
  slug: string;
  type: string;
  translations: {
    [languageCode: string]: {
      title: string;
      description?: string;
      content?: string;
      metaTitle?: string;
      metaDesc?: string;
    };
  };
}
