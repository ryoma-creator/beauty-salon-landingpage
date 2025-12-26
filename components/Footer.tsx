"use client";

import { useLanguage } from "@/contexts/LanguageContext";

export default function Footer() {
  const { locale } = useLanguage();
  const isJa = locale === 'ja';
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-50 py-8 md:py-12">
      <div className="container mx-auto px-4 text-center">
        <small className="text-gray-600 text-sm tracking-wider">
          © {currentYear} Hair Salon. {isJa ? "Built by Ryoma Taguchi" : "Built by Ryoma Taguchi"}
        </small>
      </div>
    </footer>
  );
}

