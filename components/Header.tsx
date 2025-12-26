"use client";

import { useState, useEffect } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import LanguageToggle from "./LanguageToggle";

interface NavItem {
  href: string;
  labelKey: string;
}

const navItems: NavItem[] = [
  { href: "#problems", labelKey: "problems" },
  { href: "#reasons", labelKey: "reasons" },
  { href: "#voice", labelKey: "voice" },
  { href: "#menu", labelKey: "services" },
  { href: "#staff", labelKey: "gallery" },
  { href: "#access", labelKey: "reservation" },
];

interface HeaderProps {
  onMenuToggle?: (isOpen: boolean) => void;
}

export default function Header({ onMenuToggle }: HeaderProps) {
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const href = e.currentTarget.getAttribute('href');
    
    setIsOpen(false);
    
    // スムーズスクロール
    if (href && href.startsWith('#')) {
      const targetId = href.substring(1);
      const targetElement = document.getElementById(targetId);
      if (targetElement) {
        // ヘッダーの高さを考慮してスクロール
        const headerHeight = 70;
        const targetPosition = targetElement.offsetTop - headerHeight;
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    }
  };

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setIsOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-[1000] bg-white/95 backdrop-blur-sm border-b border-gray-200 shadow-sm">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* ロゴ */}
          <a 
            href="#top" 
            className="flex items-center gap-2 text-gray-800 no-underline hover:opacity-80 transition-opacity"
            onClick={handleLogoClick}
          >
            <i className="fa-solid fa-spa text-2xl md:text-3xl text-[#8b6f7d]"></i>
            <span className="text-lg md:text-xl font-light">HAIR SALON</span>
          </a>

          {/* デスクトップナビゲーション */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleLinkClick}
                className="text-gray-700 no-underline hover:text-[#8b6f7d] transition-colors text-base font-light"
              >
                {t.menu[item.labelKey as keyof typeof t.menu]}
              </a>
            ))}
          </nav>

          {/* モバイル: 言語切替 + ハンバーガーメニュー */}
          <div className="md:hidden flex items-center gap-2">
            <LanguageToggle />
            <button
              className="text-gray-700 p-2"
              onClick={() => {
                const newState = !isOpen;
                setIsOpen(newState);
                onMenuToggle?.(newState);
              }}
              aria-label="メニュー"
            >
              <i className={`fa-solid ${isOpen ? 'fa-times' : 'fa-bars'} text-xl`}></i>
            </button>
          </div>
        </div>

        {/* モバイルメニュー */}
        {isMobile && isOpen && (
          <nav className="md:hidden pb-4 border-t border-gray-200 mt-2">
            <ul className="flex flex-col gap-2 pt-4">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={handleLinkClick}
                    className="block text-gray-700 no-underline hover:text-[#8b6f7d] transition-colors py-2 px-4"
                  >
                    {t.menu[item.labelKey as keyof typeof t.menu]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
}