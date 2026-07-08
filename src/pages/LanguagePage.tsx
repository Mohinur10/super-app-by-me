import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Check } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import clsx from 'clsx';

export const LanguagePage: React.FC = () => {
  const navigate = useNavigate();
  const { language, setLanguage, markLanguageSelected, t } = useLanguage();

  const handleContinue = () => {
    markLanguageSelected();
    navigate('/', { replace: true });
  };

  const languages = [
    { code: 'uz', name: "O'zbek", icon: '🇺🇿' },
    { code: 'ru', name: 'Русский', icon: '🇷🇺' },
    { code: 'en', name: 'English', icon: '🇬🇧' },
  ];

  return (
    <div className="min-h-screen bg-background text-white flex flex-col justify-between p-4 pb-8">
      <div className="flex-1 flex flex-col items-center justify-center">
        <div className="w-16 h-16 bg-[#198754] rounded-full flex items-center justify-center mb-6">
          <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14h4" />
          </svg>
        </div>
        
        <h1 className="text-2xl font-bold mb-2">{t('language_page_title')}</h1>
        <p className="text-muted text-sm mb-10 text-center">
          {t('language_page_desc')}
        </p>

        <div className="w-full max-w-md space-y-3">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => setLanguage(lang.code as any)}
              className={clsx(
                "w-full flex items-center justify-between p-4 rounded-xl transition-colors border",
                language === lang.code 
                  ? "bg-[#1C1C1E] border-[#198754]" 
                  : "bg-[#1C1C1E] border-transparent hover:bg-[#252528]"
              )}
            >
              <div className="flex items-center space-x-3">
                <span className="text-xl">{lang.icon}</span>
                <span className="font-medium text-[15px]">{lang.name}</span>
              </div>
              <div className={clsx(
                "w-6 h-6 rounded-full border-2 flex items-center justify-center",
                language === lang.code ? "bg-[#198754] border-[#198754]" : "border-[#3A3A3C]"
              )}>
                {language === lang.code && <Check size={14} className="text-background stroke-[3]" />}
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="w-full max-w-md mx-auto mt-6">
        <button
          onClick={handleContinue}
          className="w-full bg-[#198754] text-white font-bold py-4 rounded-full active:scale-95 transition-transform"
        >
          {t('continue')}
        </button>
      </div>
    </div>
  );
};
