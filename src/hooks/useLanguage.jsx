import React, { createContext, useState, useContext, useEffect } from "react";

// In a real app, these translations would likely live in separate JSON files.
const translations = {
  en: {
    greeting: "Welcome",
    signIn: "Sign In",
    register: "Register",
    username: "Username",
    password: "Password",
    enterApp: "ENTER THE COURTROOM",
    beginJourney: "BEGIN MY JOURNEY",
    citizen: "Normal Citizen",
    lawStudent: "Law Student",
    lawyer: "Professional Lawyer",
    citizenDesc: "Learn practical legal rights through scenarios.",
    lawStudentDesc: "Test your theoretical knowledge and drafting.",
    lawyerDesc: "Advanced case law and jurisprudence challenges.",
    dashboard: "Dashboard",
    exit: "Exit",
    totalStars: "TOTAL STARS",
    dailyStreak: "DAILY STREAK",
    badges: "YOUR BADGES",
    leaderboard: "TOP PLAYERS",
  },
  hi: {
    greeting: "स्वागत है",
    signIn: "साइन इन करें",
    register: "पंजीकरण करें",
    username: "उपयोगकर्ता नाम",
    password: "पासवर्ड",
    enterApp: "कोर्टरूम में प्रवेश करें",
    beginJourney: "यात्रा शुरू करें",
    citizen: "सामान्य नागरिक",
    lawStudent: "कानून का छात्र",
    lawyer: "पेशेवर वकील",
    citizenDesc: "परिदृश्यों के माध्यम से व्यावहारिक कानूनी अधिकार सीखें।",
    lawStudentDesc: "अपने सैद्धांतिक ज्ञान और ड्राफ्टिंग का परीक्षण करें।",
    lawyerDesc: "उन्नत केस कानून और न्यायशास्त्र चुनौतियां।",
    dashboard: "डैशबोर्ड",
    exit: "बाहर निकलें",
    totalStars: "कुल सितारे",
    dailyStreak: "दैनिक स्ट्रीक",
    badges: "आपके बैज",
    leaderboard: "शीर्ष खिलाड़ी",
  }
};

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem("lq_language") || "en";
  });

  useEffect(() => {
    localStorage.setItem("lq_language", language);
  }, [language]);

  const t = (key) => {
    return translations[language][key] || key;
  };

  const toggleLanguage = () => {
    setLanguage(prev => (prev === "en" ? "hi" : "en"));
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
