"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

interface NavItem {
  href: string;
  icon: string;
  labelKey: string;
}

const navItems: NavItem[] = [
  { href: "/", icon: "fa-house", labelKey: "home" },
  { href: "/buy", icon: "fa-shopping-cart", labelKey: "buy" },
];

export default function Header() {
  const { locale, setLocale, t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 900);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (isMobile && !isOpen) {
      e.preventDefault();
      setIsOpen(true);
    } else {
      setIsOpen(false);
    }
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest("header")) {
        setIsOpen(false);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  return (
    <header
      className={`group fixed left-0 top-0 w-10 xs:w-[60px] overflow-hidden transition-all duration-[600ms] ease-in-out z-[1000] flex flex-col border-r border-white/30 bg-[#8b6f7d]/95 backdrop-blur-sm ${
        isOpen ? "xs:w-[200px] w-[200px]" : ""
      } hover:xs:w-[200px]`}
    >
      <h1 className="m-0 flex justify-center items-center p-2 xs:p-3">
        <Link href="/" className="block">
          <i className="fa-solid fa-spa text-white text-2xl xs:text-3xl"></i>
        </Link>
      </h1>

      <nav>
        <ul className="border-b border-white/30">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={handleLinkClick}
                className="flex items-center h-10 xs:h-[60px] border-t border-white/30 text-white no-underline whitespace-nowrap hover:bg-white/15 transition-colors"
                title={t.menu[item.labelKey as keyof typeof t.menu]}
              >
                <div className="w-10 xs:w-[60px] flex items-center justify-center shrink-0">
                  <i className={`fa-solid ${item.icon} text-base xs:text-lg text-white`}></i>
                </div>
                <span className="ml-2 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {t.menu[item.labelKey as keyof typeof t.menu]}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}