"use client";

import SNSIcons from "./SNSIcons";
import LanguageToggle from "./LanguageToggle";

interface FixedUIProps {
  isMenuOpen?: boolean;
}

export default function FixedUI({ isMenuOpen = false }: FixedUIProps) {
  return (
    <div className={`hidden md:flex fixed top-28 right-4 z-[1001] flex-col gap-3 pointer-events-auto transition-opacity duration-300 ${isMenuOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
      <LanguageToggle />
      <SNSIcons />
    </div>
  );
}

