import React, { createContext, useState, useContext } from 'react';

// For simplicity in this demo, our languages are Tamil, Hindi, Telugu, English
export const languages = [
  { code: 'en-IN', name: 'English', label: 'English' },
  { code: 'ta-IN', name: 'Tamil', label: 'தமிழ்' },
  { code: 'hi-IN', name: 'Hindi', label: 'हिंदी' },
  { code: 'te-IN', name: 'Telugu', label: 'తెలుగు' }
];

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [currentLanguage, setCurrentLanguage] = useState(languages[0]);

  const setLanguage = (code) => {
    const lang = languages.find(l => l.code === code);
    if (lang) {
      setCurrentLanguage(lang);
    }
  };

  return (
    <LanguageContext.Provider value={{ currentLanguage, languages, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
