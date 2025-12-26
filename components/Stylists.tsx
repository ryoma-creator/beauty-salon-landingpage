"use client";

import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import Image from "next/image";

const stylists = [
  {
    id: 1,
    name: "セバスチャン・ウィットモア",
    nameEn: "Sebastian Whitmore",
    image: "/images/stylst1.jpg",
    commentJa: "お客様一人ひとりに合わせたカット技術で、理想のスタイルを実現します。10年以上の経験を活かし、トレンドと個性を融合させたヘアデザインをご提案いたします。",
    commentEn: "I create ideal styles with cutting techniques tailored to each customer. With over 10 years of experience, I propose hair designs that blend trends with individuality.",
    imageClassName: "object-cover object-top",
    imageStyle: { transform: "scale(0.95)" }
  },
  {
    id: 2,
    name: "シャーロット・ケンジントン",
    nameEn: "Charlotte Kensington",
    image: "/images/stylst2.jpg",
    commentJa: "カラーリングとパーマを得意としています。髪質やライフスタイルに合わせた提案で、扱いやすく美しいスタイルをお作りします。",
    commentEn: "I specialize in coloring and perms. I create manageable and beautiful styles with suggestions tailored to hair quality and lifestyle.",
    imageClassName: "object-cover"
  },
  {
    id: 3,
    name: "ジェームズ・アッシュフォード",
    nameEn: "James Ashford",
    image: "/images/stylst3.jpg",
    commentJa: "最新のトレンドを取り入れながら、お客様の魅力を最大限に引き出すスタイリングが得意です。男性・女性問わず、幅広いスタイルに対応いたします。お気軽にご相談ください。",
    commentEn: "I excel at styling that maximizes customer charm while incorporating the latest trends. I handle a wide range of styles for both men and women. Please feel free to consult with me.",
    imageClassName: "object-cover"
  }
];

export default function Stylists() {
  const { locale, t } = useLanguage();
  const isJa = locale === 'ja';
  const [imageErrors, setImageErrors] = useState<{ [key: number]: boolean }>({});

  const handleImageError = (id: number) => {
    setImageErrors((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section className="py-12 md:py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-light text-gray-800 text-center mb-12 md:mb-16 pb-4 border-b border-gray-300">
          {t.stylists.title}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {stylists.map((stylist) => (
            <div
              key={stylist.id}
              className="bg-white rounded-2xl md:rounded-3xl p-4 md:p-6 overflow-hidden border border-gray-200 shadow-sm"
            >
              <div className="relative w-full aspect-square mb-4 md:mb-6 rounded-lg overflow-hidden bg-gray-200 flex items-center justify-center">
                {imageErrors[stylist.id] ? (
                  <div className="w-full h-full flex items-center justify-center bg-gray-200">
                    <i className="fa-solid fa-user text-gray-400 text-6xl"></i>
                  </div>
                ) : (
                  <Image
                    src={stylist.image}
                    alt={isJa ? stylist.name : stylist.nameEn}
                    fill
                    className={stylist.imageClassName || "object-cover"}
                    style={stylist.imageStyle || undefined}
                    onError={() => handleImageError(stylist.id)}
                    unoptimized
                  />
                )}
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="text-xl md:text-2xl font-light text-gray-800">
                  {isJa ? stylist.name : stylist.nameEn}
                </h3>
                <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                  {isJa ? stylist.commentJa : stylist.commentEn}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


