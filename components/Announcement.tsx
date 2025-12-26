"use client";

import { useLanguage } from "@/contexts/LanguageContext";

export default function Announcement() {
  const { t, locale } = useLanguage();
  const isJa = locale === 'ja';

  const handleMoreClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const targetElement = document.getElementById('menu');
    if (targetElement) {
      const headerHeight = 70;
      const targetPosition = targetElement.offsetTop - headerHeight;
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="absolute left-1/2 transform -translate-x-1/2 bottom-10 md:bottom-20 z-10 w-full max-w-4xl px-4 flex items-center justify-between bg-white/95 backdrop-blur-sm py-3 md:py-4 rounded-full shadow-lg border border-gray-200">
      <p className="flex-1 min-w-0 text-gray-800 text-sm md:text-base font-light">
        {t.home.announcement}
      </p>
      <a
        href="#menu"
        onClick={handleMoreClick}
        className="ml-4 no-underline bg-[#8b6f7d] hover:bg-[#9b7f8d] text-white rounded-full px-4 md:px-6 py-2 transition-colors text-sm md:text-base whitespace-nowrap"
      >
        {isJa ? "詳しく見る" : "Learn More"}
      </a>
    </div>
  );
}

