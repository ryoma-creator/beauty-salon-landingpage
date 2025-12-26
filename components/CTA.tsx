"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import { FORM_URL } from "@/lib/constants";

interface CTAProps {
  variant?: "primary" | "secondary";
  className?: string;
}

export default function CTA({ variant = "primary", className = "" }: CTAProps) {
  const { locale, t } = useLanguage();
  const isJa = locale === 'ja';

  const buttonText = t.home.ctaButton;
  const buttonClass = variant === "primary"
    ? "bg-[#8b6f7d] hover:bg-[#9b7f8d] text-white text-lg md:text-xl px-8 md:px-12 py-4 md:py-5 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl"
    : "bg-gray-100 hover:bg-gray-200 text-gray-800 text-lg md:text-xl px-8 md:px-12 py-4 md:py-5 rounded-lg transition-all duration-300 border border-gray-300";

  return (
    <div className={`text-center ${className}`}>
      <a
        href={FORM_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-block ${buttonClass} font-light no-underline`}
      >
        <i className="fa-solid fa-calendar-check mr-2"></i>
        {buttonText}
      </a>
    </div>
  );
}

