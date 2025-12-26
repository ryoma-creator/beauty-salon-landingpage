"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import Image from "next/image";

const stylists = [
  {
    id: 1,
    name: "山田 花子",
    nameEn: "Hanako Yamada",
    image: "/images/stylist-1.jpg",
    commentJa: "お客様一人ひとりに合わせたカット技術で、理想のスタイルを実現します。10年以上の経験を活かし、トレンドと個性を融合させたヘアデザインをご提案いたします。",
    commentEn: "I create ideal styles with cutting techniques tailored to each customer. With over 10 years of experience, I propose hair designs that blend trends with individuality."
  },
  {
    id: 2,
    name: "佐藤 健",
    nameEn: "Ken Sato",
    image: "/images/stylist-2.jpg",
    commentJa: "カラーリングとパーマを得意としています。髪質やライフスタイルに合わせた提案で、扱いやすく美しいスタイルをお作りします。",
    commentEn: "I specialize in coloring and perms. I create manageable and beautiful styles with suggestions tailored to hair quality and lifestyle."
  },
  {
    id: 3,
    name: "鈴木 美咲",
    nameEn: "Misaki Suzuki",
    image: "/images/stylist-3.jpg",
    commentJa: "最新のトレンドを取り入れながら、お客様の魅力を最大限に引き出すスタイリングが得意です。お気軽にご相談ください。",
    commentEn: "I excel at styling that maximizes customer charm while incorporating the latest trends. Please feel free to consult with me."
  }
];

export default function Stylists() {
  const { locale } = useLanguage();
  const isJa = locale === 'ja';

  return (
    <main className="my-8 mx-4 sm-custom:my-20 sm-custom:mx-16 sm-custom:ml-[100px] lg-custom:my-24 lg-custom:mx-24 lg-custom:ml-[150px] max-w-7xl">
      <section>
        <h2 className="font-jost tracking-wider mb-12 text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
          {isJa ? "スタイリスト紹介" : "Our Stylists"}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {stylists.map((stylist) => (
            <div
              key={stylist.id}
              className="bg-gray-700/50 backdrop-blur-sm rounded-3xl p-6 overflow-hidden"
            >
              <div className="relative w-full aspect-square mb-6 rounded-lg overflow-hidden">
                <Image
                  src={stylist.image}
                  alt={isJa ? stylist.name : stylist.nameEn}
                  fill
                  className="object-cover"
                />
              </div>
              <h3 className="text-2xl font-light text-white mb-2">
                {isJa ? stylist.name : stylist.nameEn}
              </h3>
              <p className="text-white/90 leading-relaxed">
                {isJa ? stylist.commentJa : stylist.commentEn}
              </p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}


