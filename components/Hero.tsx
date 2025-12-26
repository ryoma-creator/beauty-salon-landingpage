"use client";

import { useState, useEffect } from "react";

const slides = [
  { id: 1, image: "/images/gallery-2.jpg" },
  { id: 2, image: "/images/hero-1.jpg" },
  { id: 3, image: "/images/hero-2.jpg" },
];

export default function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);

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
          }}
        />
      ))}
      <div className="absolute inset-0 flex items-center justify-center z-10">
        <div className="text-center bg-[#8b6f7d]/30 backdrop-blur-sm px-8 py-6 rounded-lg">
          <div className="flex items-center justify-center gap-4">
            <i className="fa-solid fa-spa text-white text-3xl md:text-4xl"></i>
            <h2 className="text-3xl md:text-4xl font-light text-white">
              HAIR SALON
            </h2>
          </div>
        </div>
      </div>
    </aside>
  );
}
