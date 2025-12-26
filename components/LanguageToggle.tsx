"use client";

import { useLanguage } from "@/contexts/LanguageContext";

export default function LanguageToggle() {
  const { locale, setLocale } = useLanguage();

  return (
    <button
      onClick={() => setLocale(locale === "ja" ? "en" : "ja")}
      className="bg-white/95 backdrop-blur-sm hover:bg-white text-gray-700 px-3 py-1.5 md:px-4 md:py-2 rounded-full shadow-lg transition-all duration-300 flex items-center gap-2 border border-gray-200"
      aria-label="Toggle language"
      title={locale === "ja" ? "Switch to English" : "日本語に切り替え"}
    >
      <i className="fa-solid fa-globe text-sm text-gray-700"></i>
      <span className="text-xs md:text-sm font-medium text-gray-700">{locale === "ja" ? "EN" : "日本語"}</span>
    </button>
  );
}

