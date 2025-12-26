"use client";

import { useState, useEffect } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { FORM_URL } from "@/lib/constants";

const slides = [
  { id: 1, image: "/images/gallery-2.jpg" },
  { id: 2, image: "/images/hero-1.jpg" },
  { id: 3, image: "/images/hero-2.jpg" },
];

export default function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const { locale, t } = useLanguage();
  const isJa = locale === 'ja';

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);


  return (
    <aside className="w-full h-screen fixed left-0 top-0 overflow-hidden z-0">
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className="absolute inset-0 w-full h-full transition-opacity duration-1000"
            style={{
              backgroundImage: `url(${slide.image})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              opacity: index === currentIndex ? 1 : 0,
              zIndex: index === currentIndex ? 1 : 0,
              filter: "brightness(0.85)",
            }}
        />
      ))}
      {/* 白系オーバーレイで可読性向上（明るめに調整） */}
      <div className="absolute inset-0 bg-white/40 z-[2] pointer-events-none" />
      <div id="top" className="absolute inset-0 flex flex-col items-center justify-center z-10 gap-6 md:gap-8 pt-20 pointer-events-none">
        {/* ロゴ */}
        <div className="text-center bg-white/90 backdrop-blur-md px-6 md:px-8 py-4 md:py-6 rounded-lg mb-4 shadow-xl">
          <div className="flex items-center justify-center gap-4">
            <i className="fa-solid fa-spa text-[#8b6f7d] text-2xl md:text-3xl lg:text-4xl"></i>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-light text-gray-800">
              HAIR SALON
            </h2>
          </div>
        </div>

        {/* キャッチコピー */}
        <div className="text-center px-4 max-w-3xl md:max-w-4xl">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-light text-white mb-4 md:mb-6 drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)] font-medium">
            {isJa ? (
              <>
                髪が整うと、気持ちまで<span className="whitespace-nowrap">軽くなる。</span>
              </>
            ) : (
              t.home.heroTitle
            )}
          </h1>
          <p className="text-lg md:text-xl lg:text-2xl text-white mb-8 md:mb-12 drop-shadow-[0_2px_6px_rgba(0,0,0,0.8)] font-light">
            {isJa ? (
              <>
                丁寧なカウンセリングで、あなたに似合うスタイルを<span className="whitespace-nowrap">ご提案します。</span>
              </>
            ) : (
              <>
                We offer careful consultation to propose a style that suits&nbsp;you.
              </>
            )}
          </p>
        </div>

        {/* CTAボタン */}
        <a
          href={FORM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#8b6f7d] hover:bg-[#9b7f8d] text-white text-lg md:text-xl lg:text-2xl px-8 md:px-12 lg:px-16 py-4 md:py-5 lg:py-6 rounded-lg transition-all duration-300 shadow-2xl hover:shadow-2xl hover:scale-105 font-medium no-underline inline-block relative z-[30] pointer-events-auto"
        >
          <i className="fa-solid fa-calendar-check mr-2"></i>
          {t.home.ctaButton}
        </a>
        {/* スクロール誘導 */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 pointer-events-auto animate-bounce">
          <i className="fa-solid fa-chevron-down text-white/80 text-2xl drop-shadow-lg"></i>
        </div>
      </div>
    </aside>
  );
}
