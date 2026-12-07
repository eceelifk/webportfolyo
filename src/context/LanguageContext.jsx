import { createContext, useContext, useEffect, useState } from 'react';
import tr from '../data/locales/tr.json';
import en from '../data/locales/en.json';

const locales = { tr, en };
const LanguageContext = createContext();

// TR / EN çoklu dil yönetimi için Context
export function LanguageProvider({ children }) {
  // Kayıtlı dil tercihini localStorage'dan oku (varsayılan: tr)
  const [language, setLanguage] = useState(() => {
    const savedLang = localStorage.getItem('language');
    return savedLang === 'en' || savedLang === 'tr' ? savedLang : 'tr';
  });

  // Dil değiştikçe html lang özniteliğini ve localStorage'ı güncelle
  useEffect(() => {
    document.documentElement.lang = language;
    localStorage.setItem('language', language);
  }, [language]);

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'tr' ? 'en' : 'tr'));
  };

  // Nokta notasyonu ile (örn: "nav.home") ilgili JSON dosyasından metni getir
  const t = (key) => {
    const keys = key.split('.');
    let value = locales[language];
    for (const k of keys) {
      value = value?.[k];
    }
    return value ?? key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

// Çeviri fonksiyonu ve aktif dil bilgisi için özel hook
export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage, LanguageProvider içinde kullanılmalıdır.');
  }
  return context;
}
