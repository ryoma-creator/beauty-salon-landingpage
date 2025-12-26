"use client";

import { useLanguage } from "@/contexts/LanguageContext";

export default function Problems() {
  const { locale } = useLanguage();
  const isJa = locale === 'ja';

  const problems = isJa
    ? [
        "髪のダメージが気になる",
        "自分に合うスタイルがわからない",
        "カラーの色持ちが悪い",
      ]
    : [
        "Concerned about hair damage",
        "Don't know what style suits you",
        "Hair color doesn't last long",
      ];

  return (
    <section id="problems" className="py-14 md:py-16 px-4">
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-light text-gray-800 text-center mb-8 md:mb-12">
          {isJa ? "こんなお悩みありませんか？" : "Do you have these concerns?"}
        </h2>
        <div className="flex justify-center">
          <ul className="max-w-sm md:max-w-md text-left space-y-4 md:space-y-6 text-lg md:text-xl text-gray-700">
            {problems.map((problem, index) => (
              <li key={index} className="flex items-start gap-3 md:gap-4">
                <span className="mt-[2px] text-[#8b6f7d] text-2xl md:text-3xl">✓</span>
                <span className="font-light">{problem}</span>
              </li>
            ))}
          </ul>
        </div>
        <p className="text-center mt-10 md:mt-12 text-xl md:text-2xl lg:text-3xl font-light text-gray-800">
          {isJa ? "当店にお任せください！" : "Leave it to us!"}
        </p>
      </div>
    </section>
  );
}

