import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';

type Language = 'ar' | 'fr';

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (ar: string, fr: string) => string;
  dir: 'rtl' | 'ltr';
  isAr: boolean;
}

const LanguageContext = createContext<LanguageContextType>({
  lang: 'ar',
  setLang: () => {},
  t: (ar: string) => ar,
  dir: 'rtl',
  isAr: true,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Language>('ar');

  const setLang = useCallback((newLang: Language) => {
    setLangState(newLang);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  const t = useCallback((ar: string, fr: string) => lang === 'ar' ? ar : fr, [lang]);
  const dir = lang === 'ar' ? 'rtl' as const : 'ltr' as const;
  const isAr = lang === 'ar';

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, dir, isAr }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLang() {
  return useContext(LanguageContext);
}
