"use client";

import { useLanguage } from "@/contexts/LanguageContext";

export default function Voice() {
  const { locale } = useLanguage();
  const isJa = locale === 'ja';

  const voices = isJa
    ? [
        {
          comment: "髪質が変わりました！スタッフの方が親切で、安心して任せられます。",
          name: "30代女性",
        },
        {
          comment: "自分に合うスタイルを提案してもらえて、毎回満足しています。",
          name: "20代女性",
        },
        {
          comment: "初めてでしたが、丁寧にカウンセリングしてもらえて良かったです。",
          name: "40代女性",
        },
      ]
    : [
        {
          comment: "My hair quality has changed! The staff is kind and I feel comfortable leaving it to them.",
          name: "30s Female",
        },
        {
          comment: "They propose styles that suit me, and I'm satisfied every time.",
          name: "20s Female",
        },
        {
          comment: "It was my first time, but I was happy with the careful consultation.",
          name: "40s Female",
        },
      ];

  return (
    <section id="voice" className="py-16 md:py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-light text-gray-800 text-center mb-12 md:mb-16">
          {isJa ? "お客様の声" : "Customer Reviews"}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {voices.map((voice, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl md:rounded-3xl p-6 md:p-8 border border-gray-200 shadow-sm"
            >
              <div className="mb-4">
                <div className="flex text-[#8b6f7d] text-xl md:text-2xl mb-2">
                  {[...Array(5)].map((_, i) => (
                    <i key={i} className="fa-solid fa-star"></i>
                  ))}
                </div>
              </div>
              <p className="text-gray-700 text-base md:text-lg leading-relaxed mb-4 md:mb-6">
                「{voice.comment}」
              </p>
              <p className="text-gray-500 text-sm md:text-base text-right">
                {voice.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

