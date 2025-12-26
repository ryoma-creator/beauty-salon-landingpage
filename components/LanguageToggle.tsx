"use client";

import { useLanguage } from "@/contexts/LanguageContext";

export default function LanguageToggle() {
  const { locale, setLocale } = useLanguage();

  return (
    <button
      onClick={() => setLocale(locale === "ja" ? "en" : "ja")}
      className="fixed top-4 right-4 z-[1001] bg-[#8b6f7d]/95 backdrop-blur-sm hover:bg-[#8b6f7d] text-white px-4 py-2 rounded-full shadow-lg transition-all duration-300 flex items-center gap-2 border border-white/30"
      aria-label="Toggle language"
      title={locale === "ja" ? "Switch to English" : "日本語に切り替え"}
    >
      <i className="fa-solid fa-globe text-sm text-white"></i>
      <span className="text-sm font-medium text-white">{locale === "ja" ? "EN" : "日本語"}</span>
    </button>
  );
}

