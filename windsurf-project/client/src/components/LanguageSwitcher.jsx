import React from 'react';
import { useLanguage } from '../context/LanguageContext';

const LanguageSwitcher = () => {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="flex items-center space-x-1 bg-muted p-1 rounded-lg">
      <button
        onClick={() => setLanguage('en')}
        className={`px-3 py-1 text-sm font-semibold rounded-md transition-colors duration-300 ${
          language === 'en' ? 'bg-primary text-primary-foreground shadow-sm' : 'text-muted-foreground hover:bg-background/70'
        }`}
      >
        EN
      </button>
      <button
        onClick={() => setLanguage('ru')}
        className={`px-3 py-1 text-sm font-semibold rounded-md transition-colors duration-300 ${
          language === 'ru' ? 'bg-primary text-primary-foreground shadow-sm' : 'text-muted-foreground hover:bg-background/70'
        }`}
      >
        RU
      </button>
    </div>
  );
};

export default LanguageSwitcher;
