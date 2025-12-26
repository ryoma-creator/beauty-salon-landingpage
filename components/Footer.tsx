"use client";

import { useLanguage } from "@/contexts/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();
  return (
    <footer>
      <small className="block fixed right-[5px] bottom-[60px] [writing-mode:vertical-lr] opacity-50 tracking-wider text-[0.8rem] max-[height:400px]:static max-[height:400px]:[writing-mode:horizontal-tb] max-[height:400px]:text-center">
        Copyright© Ryoma Taguchi
      </small>
    </footer>
  );
}

