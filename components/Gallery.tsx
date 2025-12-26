"use client";

import Image from "next/image";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Gallery() {
  const { locale, t } = useLanguage();
  const isJa = locale === 'ja';

  const stylistName = isJa ? "エミリー・ローズ" : "Emily Rose";
  const stylistNameEn = "Emily Rose";

  return (
    <section className="min-h-screen py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* タイトル */}
        <h2 className="text-4xl md:text-5xl font-light text-white text-center mb-16 pb-4 border-b border-white/20">
          {isJa ? "スタイリスト" : "Stylist"}
        </h2>

        {/* スタイリスト紹介 */}
        <div className="bg-black/50 backdrop-blur-sm rounded-2xl p-8 mb-16 max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="relative w-48 h-48 rounded-full overflow-hidden shrink-0">
              <Image
                src="/images/woman-1274056_1920.jpg"
                alt={stylistName}
                fill
                className="object-cover grayscale"
              />
            </div>
            <div className="flex-1 text-center md:text-left">
              <h3 className="text-3xl font-light text-white mb-3">
                {stylistName}
              </h3>
              <p className="text-white/90 text-lg mb-4">
                {isJa ? "トップスタイリスト" : "Top Stylist"}
              </p>
              <p className="text-white/80 leading-relaxed">
                {isJa
                  ? "10年以上の経験を活かし、お客様一人ひとりに合わせたカット技術で理想のスタイルを実現します。トレンドと個性を融合させたヘアデザインをご提案いたします。"
                  : "With over 10 years of experience, I create ideal styles with cutting techniques tailored to each customer. I propose hair designs that blend trends with individuality."
                }
              </p>
            </div>
          </div>
        </div>

        {/* 施術例 */}
        <h3 className="text-3xl font-light text-white text-center mb-12">
          {isJa ? "施術例" : "Style Examples"}
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 4, 5, 6, 7, 8, 9, 10].map((item) => (
            <div key={item} className="relative group overflow-hidden rounded-xl">
              <div className="relative h-80">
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
