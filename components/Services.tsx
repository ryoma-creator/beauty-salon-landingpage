"use client";

import { useLanguage } from "@/contexts/LanguageContext";

export default function Services() {
  const { t, locale } = useLanguage();
  const isJa = locale === 'ja';

  return (
    <section id="menu" className="py-12 md:py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-light text-gray-800 text-center mb-12 md:mb-20">
          {t.menu.services}
        </h2>
        
        {/* ヘアカット */}
        <div className="bg-gray-50 rounded-2xl md:rounded-3xl p-6 md:p-10 mb-6 md:mb-8 border border-gray-200">
          <h3 className="text-2xl md:text-3xl lg:text-4xl font-light text-gray-800 mb-6 md:mb-10 pb-3 md:pb-4 border-b border-gray-300">
            {isJa ? "ヘアカット" : "Haircut"}
          </h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center border-b border-gray-200 pb-3 md:pb-4">
              <span className="text-gray-700 text-base md:text-lg">{isJa ? "子供" : "Children"}</span>
              <span className="text-gray-800 text-lg md:text-xl font-medium">¥3,000</span>
            </div>
            <div className="flex justify-between items-center border-b border-gray-200 pb-3 md:pb-4">
              <span className="text-gray-700 text-base md:text-lg">{isJa ? "中学生以上" : "Junior High School and Above"}</span>
              <span className="text-gray-800 text-lg md:text-xl font-medium">¥5,000</span>
            </div>
            <div className="flex justify-between items-center pb-3 md:pb-4">
              <span className="text-gray-700 text-base md:text-lg">{isJa ? "65歳以上" : "65 and Over"}</span>
              <span className="text-gray-800 text-lg md:text-xl font-medium">¥4,000</span>
            </div>
          </div>
        </div>

        {/* カラーリング */}
        <div className="bg-gray-50 rounded-2xl md:rounded-3xl p-6 md:p-10 mb-6 md:mb-8 border border-gray-200">
          <h3 className="text-2xl md:text-3xl lg:text-4xl font-light text-gray-800 mb-6 md:mb-10 pb-3 md:pb-4 border-b border-gray-300">
            {isJa ? "カラーリング" : "Coloring"}
          </h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center border-b border-gray-200 pb-3 md:pb-4">
              <span className="text-gray-700 text-base md:text-lg">{isJa ? "フルカラー" : "Full Color"}</span>
              <span className="text-gray-800 text-lg md:text-xl font-medium">¥8,000</span>
            </div>
            <div className="flex justify-between items-center pb-3 md:pb-4">
              <span className="text-gray-700 text-base md:text-lg">{isJa ? "ハイライト" : "Highlights"}</span>
              <span className="text-gray-800 text-lg md:text-xl font-medium">¥10,000</span>
            </div>
          </div>
        </div>

        {/* パーマ */}
        <div className="bg-gray-50 rounded-2xl md:rounded-3xl p-6 md:p-10 mb-6 md:mb-8 border border-gray-200">
          <h3 className="text-2xl md:text-3xl lg:text-4xl font-light text-gray-800 mb-6 md:mb-10 pb-3 md:pb-4 border-b border-gray-300">
            {isJa ? "パーマ" : "Perm"}
          </h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center border-b border-gray-200 pb-3 md:pb-4">
              <span className="text-gray-700 text-base md:text-lg">{isJa ? "スタンダードパーマ" : "Standard Perm"}</span>
              <span className="text-gray-800 text-lg md:text-xl font-medium">¥9,000</span>
            </div>
            <div className="flex justify-between items-center pb-3 md:pb-4">
              <span className="text-gray-700 text-base md:text-lg">{isJa ? "デジタルパーマ" : "Digital Perm"}</span>
              <span className="text-gray-800 text-lg md:text-xl font-medium">¥12,000</span>
            </div>
          </div>
        </div>

        {/* トリートメント */}
        <div className="bg-gray-50 rounded-2xl md:rounded-3xl p-6 md:p-10 mb-6 md:mb-8 border border-gray-200">
          <h3 className="text-2xl md:text-3xl lg:text-4xl font-light text-gray-800 mb-6 md:mb-10 pb-3 md:pb-4 border-b border-gray-300">
            {isJa ? "トリートメント" : "Treatment"}
          </h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center border-b border-gray-200 pb-3 md:pb-4">
              <span className="text-gray-700 text-base md:text-lg">{isJa ? "ベーシックトリートメント" : "Basic Treatment"}</span>
              <span className="text-gray-800 text-lg md:text-xl font-medium">¥6,000</span>
            </div>
            <div className="flex justify-between items-center pb-3 md:pb-4">
              <span className="text-gray-700 text-base md:text-lg">{isJa ? "プレミアムトリートメント" : "Premium Treatment"}</span>
              <span className="text-gray-800 text-lg md:text-xl font-medium">¥8,000</span>
            </div>
          </div>
        </div>

        {/* ブライダル */}
        <div className="bg-gray-50 rounded-2xl md:rounded-3xl p-6 md:p-10 border border-gray-200">
          <h3 className="text-2xl md:text-3xl lg:text-4xl font-light text-gray-800 mb-6 md:mb-10 pb-3 md:pb-4 border-b border-gray-300">
            {isJa ? "ブライダルサービス" : "Bridal Service"}
          </h3>
          <div className="text-gray-700 text-base md:text-lg">
            {isJa 
              ? "ヘアセットとメイクアップ、トライアルセッション付き…¥30,000（※事前予約）"
              : "Hair set and makeup, including trial session... ¥30,000 (※Advance reservation required)"
            }
          </div>
        </div>
      </div>
    </section>
  );
}
