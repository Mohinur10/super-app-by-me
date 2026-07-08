import React from 'react';
import { X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface LanguageModalProps {
  onClose: () => void;
}

export const LanguageModal: React.FC<LanguageModalProps> = ({ onClose }) => {
  const { language, setLanguage } = useLanguage();

  const languages = [
    { code: 'uz', label: "O'zbek" },
    { code: 'ru', label: "Русский" },
    { code: 'en', label: "English" }
  ];

  const handleSelect = (code: string) => {
    setLanguage(code as 'uz' | 'ru' | 'en');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 backdrop-blur-sm sm:items-center p-4">
      <div 
        className="bg-[#1C1C1E] w-full max-w-md rounded-2xl overflow-hidden shadow-2xl animate-in slide-in-from-bottom-10 sm:zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center p-4 border-b border-white/10">
          <h2 className="text-xl font-bold text-white">Tilni tanlang</h2>
          <button 
            onClick={onClose}
            className="p-1.5 bg-white/10 rounded-full hover:bg-white/20 transition-colors"
          >
            <X size={20} className="text-white" />
          </button>
        </div>
        
        <div className="p-4 space-y-3">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => handleSelect(lang.code)}
              className={`w-full flex items-center justify-between p-4 rounded-xl transition-colors ${
                language === lang.code 
                  ? 'bg-[#198754]/20 border border-[#198754]' 
                  : 'bg-[#2C2C2E] border border-transparent hover:bg-[#3C3C3E]'
              }`}
            >
              <span className={`font-medium ${language === lang.code ? 'text-[#198754]' : 'text-white'}`}>
                {lang.label}
              </span>
              {language === lang.code && (
                <div className="w-5 h-5 rounded-full bg-[#198754] flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-white" />
                </div>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
