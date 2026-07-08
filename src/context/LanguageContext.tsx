/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useState, useEffect, type ReactNode } from 'react';

type Language = 'uz' | 'ru' | 'en';

const translations = {
  uz: {
    language_page_title: "Tilni tanlaymizmi?",
    language_page_desc: "Keyinroq sozlamalardan o'zgartirishingiz mumkin",
    continue: "Davom etish",
    home: "Asosiy",
    markets: "Bozorlar",
    cart: "Savat",
    favorites: "Sevimlilar",
    profile: "Profil",
    search_placeholder: "Mahsulotlarni qidirish...",
  },
  ru: {
    language_page_title: "Выбрать язык?",
    language_page_desc: "Вы сможете изменить это позже в настройках",
    continue: "Продолжить",
    home: "Главная",
    markets: "Рынки",
    cart: "Корзина",
    favorites: "Избранное",
    profile: "Профиль",
    search_placeholder: "Поиск товаров...",
  },
  en: {
    language_page_title: "Choose a language?",
    language_page_desc: "You can change this later in settings",
    continue: "Continue",
    home: "Home",
    markets: "Markets",
    cart: "Cart",
    favorites: "Favorites",
    profile: "Profile",
    search_placeholder: "Search products...",
  }
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  hasSelectedLanguage: boolean;
  markLanguageSelected: () => void;
  t: (key: keyof typeof translations['uz']) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>('uz');
  const [hasSelectedLanguage, setHasSelectedLanguage] = useState<boolean>(false);

  useEffect(() => {
    const savedLang = localStorage.getItem('savat_language') as Language;
    const hasSelected = localStorage.getItem('savat_lang_selected');
    
    if (savedLang) {
      setLanguageState(savedLang);
    }
    if (hasSelected) {
      setHasSelectedLanguage(true);
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('savat_language', lang);
  };

  const markLanguageSelected = () => {
    setHasSelectedLanguage(true);
    localStorage.setItem('savat_lang_selected', 'true');
  };

  const t = (key: keyof typeof translations['uz']) => {
    return translations[language]?.[key] || translations['uz'][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, hasSelectedLanguage, markLanguageSelected, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
