"use client";

import { useLanguage } from "@/contexts/LanguageContext";

export default function Services() {
  const { t, locale } = useLanguage();
  const isJa = locale === 'ja';

  return (
    <section className="min-h-screen py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl font-light text-white text-center mb-20">
          {t.menu.services}
        </h2>
        
        {/* ヘアカット */}
        <div className="bg-black/50 backdrop-blur-sm rounded-3xl p-10 mb-8">
          <h3 className="text-4xl font-light text-white mb-10 pb-4 border-b border-white/20">
            {isJa ? "ヘアカット" : "Haircut"}
          </h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center border-b border-white/10 pb-4">
              <span className="text-white text-lg">{isJa ? "子供" : "Children"}</span>
              <span className="text-white text-xl">¥3,000</span>
            </div>
            <div className="flex justify-between items-center border-b border-white/10 pb-4">
              <span className="text-white text-lg">{isJa ? "中学生以上" : "Junior High School and Above"}</span>
              <span className="text-white text-xl">¥5,000</span>
            </div>
            <div className="flex justify-between items-center pb-4">
              <span className="text-white text-lg">{isJa ? "65歳以上" : "65 and Over"}</span>
              <span className="text-white text-xl">¥4,000</span>
            </div>
          </div>
        </div>

        {/* カラーリング */}
        <div className="bg-black/50 backdrop-blur-sm rounded-3xl p-10 mb-8">
          <h3 className="text-4xl font-light text-white mb-10 pb-4 border-b border-white/20">
            {isJa ? "カラーリング" : "Coloring"}
          </h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center border-b border-white/10 pb-4">
              <span className="text-white text-lg">{isJa ? "フルカラー" : "Full Color"}</span>
              <span className="text-white text-xl">¥8,000</span>
            </div>
            <div className="flex justify-between items-center pb-4">
              <span className="text-white text-lg">{isJa ? "ハイライト" : "Highlights"}</span>
              <span className="text-white text-xl">¥10,000</span>
            </div>
          </div>
        </div>

        {/* パーマ */}
        <div className="bg-black/50 backdrop-blur-sm rounded-3xl p-10 mb-8">
          <h3 className="text-4xl font-light text-white mb-10 pb-4 border-b border-white/20">
            {isJa ? "パーマ" : "Perm"}
          </h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center border-b border-white/10 pb-4">
              <span className="text-white text-lg">{isJa ? "スタンダードパーマ" : "Standard Perm"}</span>
              <span className="text-white text-xl">¥9,000</span>
            </div>
            <div className="flex justify-between items-center pb-4">
              <span className="text-white text-lg">{isJa ? "デジタルパーマ" : "Digital Perm"}</span>
              <span className="text-white text-xl">¥12,000</span>
            </div>
          </div>
        </div>

        {/* トリートメント */}
        <div className="bg-black/50 backdrop-blur-sm rounded-3xl p-10 mb-8">
          <h3 className="text-4xl font-light text-white mb-10 pb-4 border-b border-white/20">
            {isJa ? "トリートメント" : "Treatment"}
          </h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center border-b border-white/10 pb-4">
              <span className="text-white text-lg">{isJa ? "ベーシックトリートメント" : "Basic Treatment"}</span>
              <span className="text-white text-xl">¥6,000</span>
            </div>
            <div className="flex justify-between items-center pb-4">
              <span className="text-white text-lg">{isJa ? "プレミアムトリートメント" : "Premium Treatment"}</span>
              <span className="text-white text-xl">¥8,000</span>
            </div>
          </div>
        </div>

        {/* ブライダル */}
        <div className="bg-black/50 backdrop-blur-sm rounded-3xl p-10">
          <h3 className="text-4xl font-light text-white mb-10 pb-4 border-b border-white/20">
            {isJa ? "ブライダルサービス" : "Bridal Service"}
          </h3>
          <div className="text-white text-lg">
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
