"use client";

import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageTop from "@/components/PageTop";
import Hero from "@/components/Hero";
import Copyright from "@/components/Copyright";
import FixedUI from "@/components/FixedUI";
import Problems from "@/components/Problems";
import Reasons from "@/components/Reasons";
import Voice from "@/components/Voice";
import Services from "@/components/Services";
import Gallery from "@/components/Gallery";
import Stylists from "@/components/Stylists";
import Reservation from "@/components/Reservation";
import CTA from "@/components/CTA";

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <Hero />
      <Header onMenuToggle={setIsMenuOpen} />
      <FixedUI isMenuOpen={isMenuOpen} />

      <main className="relative z-10" style={{ marginTop: '88vh' }}>

        {/* こんなお悩みありませんか？セクション */}
        <div className="relative bg-gray-50">
          <div className="relative z-10">
            <Problems />
          </div>
        </div>

        {/* 選ばれる3つの理由セクション */}
        <div className="relative bg-white">
          <div className="relative z-10">
            <Reasons />
          </div>
        </div>

        {/* お客様の声セクション */}
        <div className="relative bg-gray-50">
          <div className="relative z-10">
            <Voice />
          </div>
        </div>

        {/* メニューセクション */}
        <div className="relative bg-white">
          <div className="relative z-10">
            <Services />
            {/* メニュー下CTA */}
            <div className="pb-12 md:pb-20">
              <CTA variant="secondary" />
            </div>
          </div>
        </div>

        {/* スタイリストセクション */}
        <div className="relative bg-gray-50">
          <div className="relative z-10">
            <Gallery />
            <Stylists />
          </div>
        </div>

        {/* 予約・アクセスセクション */}
        <div className="relative bg-white z-20">
          <div className="relative z-10">
            <Reservation />
          </div>
        </div>
      </main>

      <Footer />
      <PageTop />
    </>
  );
}
