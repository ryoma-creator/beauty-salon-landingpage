"use client";

import { useState, useEffect } from "react";

export default function PageTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY >= 300);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (!isVisible) return null;

  return (
    <div className="pagetop">
      <a
        href="#"
        onClick={scrollToTop}
        className="block no-underline text-center z-[99] animate-[opa1_1s_0.4s_both] fixed right-5 bottom-5 text-white text-2xl bg-black/20 w-[60px] leading-[60px] rounded-full"
      >
        <i className="fas fa-angle-double-up"></i>
      </a>
    </div>
  );
}


