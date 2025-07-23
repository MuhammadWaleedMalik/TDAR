import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Language, LanguageContent } from '../types';

interface LanguageContextType {
  currentLanguage: Language;
  changeLanguage: (language: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

const translations: LanguageContent = {
  'nav.home': {
    en: 'Home',
    zh: '首页',
    ja: 'ホーム',
    es: 'Inicio',
    fr: 'Accueil'
  },
  'nav.explore': {
    en: 'Explore',
    zh: '探索',
    ja: '探索',
    es: 'Explorar',
    fr: 'Explorer'
  },
  'nav.about': {
    en: 'About',
    zh: '关于',
    ja: '概要',
    es: 'Acerca de',
    fr: 'À propos'
  },
  'nav.contact': {
    en: 'Contact',
    zh: '联系',
    ja: '連絡先',
    es: 'Contacto',
    fr: 'Contact'
  },
  'nav.login': {
    en: 'Login',
    zh: '登录',
    ja: 'ログイン',
    es: 'Iniciar sesión',
    fr: 'Connexion'
  },
  'nav.register': {
    en: 'Register',
    zh: '注册',
    ja: '登録',
    es: 'Registrarse',
    fr: "S'inscrire"
  },
  'hero.title': {
    en: 'Digital Archaeological Record',
    zh: '数字考古记录',
    ja: 'デジタル考古学記録',
    es: 'Registro Arqueológico Digital',
    fr: 'Enregistrement Archéologique Numérique'
  },
  'hero.subtitle': {
    en: 'Preserving the past, enabling the future of archaeological research',
    zh: '保护过去，促进考古研究的未来',
    ja: '過去を保存し、考古学研究の未来を可能にする',
    es: 'Preservando el pasado, habilitando el futuro de la investigación arqueológica',
    fr: 'Préserver le passé, permettre l\'avenir de la recherche archéologique'
  }
};

interface LanguageProviderProps {
  children: ReactNode;
}

export const LanguageProvider: React.FC<LanguageProviderProps> = ({ children }) => {
  const [currentLanguage, setCurrentLanguage] = useState<Language>('en');

  const changeLanguage = (language: Language) => {
    setCurrentLanguage(language);
    localStorage.setItem('tdar_language', language);
  };

  const t = (key: string): string => {
    return translations[key]?.[currentLanguage] || key;
  };

  return (
    <LanguageContext.Provider value={{ currentLanguage, changeLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};