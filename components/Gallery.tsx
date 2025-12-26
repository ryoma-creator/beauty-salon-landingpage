"use client";

import { useState } from "react";
import Image from "next/image";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Gallery() {
  const { locale, t } = useLanguage();
  const isJa = locale === 'ja';
  const [imageError, setImageError] = useState(false);

  const stylistName = "Sebastian Whitmore";
  const stylistNameEn = "Sebastian Whitmore";

  return (
    <section id="staff" className="py-12 md:py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* タイトル */}
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-light text-gray-800 text-center mb-12 md:mb-16 pb-4 border-b border-gray-300">
          {t.gallery.title}
        </h2>

        {/* スタイリスト紹介 */}
        <div className="bg-gray-50 rounded-2xl p-6 md:p-8 mb-12 md:mb-16 max-w-4xl mx-auto border border-gray-200">
          <div className="flex flex-col md:flex-row items-center gap-6 md:gap-8">
            <div className="relative w-40 h-40 md:w-48 md:h-48 rounded-full overflow-hidden shrink-0 bg-gray-200 flex items-center justify-center">
              {imageError ? (
                <div className="w-full h-full flex items-center justify-center bg-gray-200">
                  <i className="fa-solid fa-user text-gray-400 text-5xl"></i>
                </div>
              ) : (
                <Image
                  src="/images/woman-1274056_1920.jpg"
                  alt={stylistName}
                  fill
                  className="object-cover"
                  onError={() => setImageError(true)}
                  unoptimized
                />
              )}
            </div>
            <div className="flex-1 text-center md:text-left">
              <h3 className="text-2xl md:text-3xl font-light text-gray-800 mb-2 md:mb-3">
                {stylistName}
              </h3>
              <p className="text-gray-600 text-base md:text-lg mb-3 md:mb-4">
                {t.stylists.topStylist}
              </p>
              <p className="text-gray-700 text-sm md:text-base leading-relaxed">
                {isJa
                  ? "10年以上の経験を活かし、お客様一人ひとりに合わせたカット技術で理想のスタイルを実現します。トレンドと個性を融合させたヘアデザインをご提案いたします。"
                  : "With over 10 years of experience, I create ideal styles with cutting techniques tailored to each customer. I propose hair designs that blend trends with individuality."
                }
              </p>
            </div>
          </div>
        </div>

        {/* 施術例 */}
        <h3 className="text-2xl md:text-3xl font-light text-gray-800 text-center mb-8 md:mb-12">
          {t.gallery.styleExamples}
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {[1, 2, 4, 5, 6, 7, 8, 9, 10].map((item) => (
            <div key={item} className="relative group overflow-hidden rounded-lg md:rounded-xl">
              <div className="relative h-64 md:h-80">
                <Image
                  src={`/images/gallery-${item}.jpg`}
                  alt={isJa ? `スタイル ${item}` : `Style ${item}`}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                <p className="text-white text-lg">
                  {isJa ? `スタイル ${item}` : `Style ${item}`}
                </p>
                <p className="text-white/70 text-sm">
                  {isJa ? `担当: ${stylistName}` : `Stylist: ${stylistNameEn}`}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
