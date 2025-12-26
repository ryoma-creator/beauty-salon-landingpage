"use client";

import { useLanguage } from "@/contexts/LanguageContext";

export default function Reasons() {
  const { locale } = useLanguage();
  const isJa = locale === 'ja';

  const reasons = isJa
    ? [
        {
          title: "丁寧なカウンセリング",
          description: "お客様一人ひとりの髪質やライフスタイルに合わせて、最適なスタイルをご提案します。",
        },
        {
          title: "こだわりの技術",
          description: "最新の技術と長年の経験を活かし、お客様の魅力を最大限に引き出します。",
        },
        {
          title: "安心の空間",
          description: "初めての方もリピーターの方も、リラックスしてお過ごしいただける空間です。",
        },
      ]
    : [
        {
          title: "Careful Consultation",
          description: "We propose the best style tailored to each customer's hair quality and lifestyle.",
        },
        {
          title: "Dedicated Techniques",
          description: "We maximize your charm using the latest techniques and years of experience.",
        },
        {
          title: "Comfortable Space",
          description: "A relaxing space where both first-time and repeat customers can feel at ease.",
        },
      ];

  return (
    <section id="reasons" className="py-16 md:py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-light text-gray-800 text-center mb-12 md:mb-16">
          {isJa ? "選ばれる3つの理由" : "Three Reasons to Choose Us"}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-2xl md:rounded-3xl p-6 md:p-8 text-center border border-gray-200"
            >
              <div className="text-4xl md:text-5xl font-light text-[#8b6f7d] mb-4 md:mb-6">
                {index + 1}
              </div>
              <h3 className="text-2xl md:text-3xl font-light text-gray-800 mb-4 md:mb-6">
                {reason.title}
              </h3>
              <p className="text-gray-600 text-base md:text-lg leading-relaxed">
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

