"use client";

import { useState } from "react";
import { loadStripe } from "@stripe/stripe-js";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SNSIcons from "@/components/SNSIcons";
import PageTop from "@/components/PageTop";
import Copyright from "@/components/Copyright";
import LanguageToggle from "@/components/LanguageToggle";
import { useLanguage } from "@/contexts/LanguageContext";

const stripePromise = loadStripe(
  process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || ""
);

export default function BuyPage() {
  const { locale, t } = useLanguage();
  const [loading, setLoading] = useState(false);

  const handleCheckout = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({}),
      });

      const { sessionId } = await response.json();
      const stripe = await stripePromise;

      if (stripe) {
        const { error } = await stripe.redirectToCheckout({
          sessionId,
        });

        if (error) {
          console.error("Error redirecting to checkout:", error);
          alert(error.message);
        }
      }
    } catch (error) {
      console.error("Error:", error);
      alert(locale === "ja" ? "決済処理中にエラーが発生しました。" : "An error occurred during checkout.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-grid relative">
      <div
        className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(/images/hero-1.jpg)",
          backgroundAttachment: "fixed",
          filter: "blur(2px)",
        }}
      />
      <div className="fixed inset-0 z-[1] bg-black/20" />
      <Header />
      <LanguageToggle />
      <div className="relative z-10">
        <main className="my-8 mx-4 sm-custom:my-20 sm-custom:mx-16 sm-custom:ml-[100px] lg-custom:my-24 lg-custom:mx-24 lg-custom:ml-[150px] max-w-5xl">
          <section className="min-h-screen py-20 px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-4xl md:text-5xl font-light text-white text-center mb-16 pb-4 border-b border-white/20">
                {t.purchase.title}
              </h2>

              <div className="bg-gray-800/70 backdrop-blur-sm rounded-3xl p-10 mb-8">
                <div className="text-center mb-10">
                  <h3 className="text-3xl font-light text-white mb-4">
                    {t.purchase.productName}
                  </h3>
                  <p className="text-5xl font-light text-white mb-6">
                    {t.purchase.price}
                  </p>
                  <p className="text-white/80 text-lg mb-8">
                    {t.purchase.description}
                  </p>
                </div>

                <div className="mb-10">
                  <h4 className="text-2xl font-light text-white mb-6 text-center">
                    {t.purchase.features.title}
                  </h4>
                  <ul className="space-y-4">
                    <li className="flex items-center text-white/80">
                      <i className="fa-solid fa-check text-[#8b6f7d] mr-3"></i>
                      {t.purchase.features.feature1}
                    </li>
                    <li className="flex items-center text-white/80">
                      <i className="fa-solid fa-check text-[#8b6f7d] mr-3"></i>
                      {t.purchase.features.feature2}
                    </li>
                    <li className="flex items-center text-white/80">
                      <i className="fa-solid fa-check text-[#8b6f7d] mr-3"></i>
                      {t.purchase.features.feature3}
                    </li>
                    <li className="flex items-center text-white/80">
                      <i className="fa-solid fa-check text-[#8b6f7d] mr-3"></i>
                      {t.purchase.features.feature4}
                    </li>
                    <li className="flex items-center text-white/80">
                      <i className="fa-solid fa-check text-[#8b6f7d] mr-3"></i>
                      {t.purchase.features.feature5}
                    </li>
                    <li className="flex items-center text-white/80">
                      <i className="fa-solid fa-check text-[#8b6f7d] mr-3"></i>
                      {t.purchase.features.feature6}
                    </li>
                  </ul>
                </div>

                <div className="text-center">
                  <button
                    onClick={handleCheckout}
                    disabled={loading}
                    className="bg-[#8b6f7d] hover:bg-[#9b7f8d] text-white text-xl px-12 py-4 rounded-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? (
                      <span className="flex items-center justify-center">
                        <i className="fa-solid fa-spinner fa-spin mr-2"></i>
                        {locale === "ja" ? "処理中..." : "Processing..."}
                      </span>
                    ) : (
                      t.purchase.buyButton
                    )}
                  </button>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>
      <SNSIcons />
      <Footer />
      <Copyright />
      <PageTop />
    </div>
  );
}

