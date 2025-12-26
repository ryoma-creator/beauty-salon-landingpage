"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SNSIcons from "@/components/SNSIcons";
import PageTop from "@/components/PageTop";
import Copyright from "@/components/Copyright";
import LanguageToggle from "@/components/LanguageToggle";
import { useLanguage } from "@/contexts/LanguageContext";

export default function SuccessPage() {
  const { t, locale } = useLanguage();
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");
  const [downloadLink, setDownloadLink] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchDownloadLink = async () => {
      if (!sessionId) {
        setError(locale === "ja" ? "セッションIDが見つかりません" : "Session ID not found");
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(`/api/download?session_id=${sessionId}`);
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || (locale === "ja" ? "ダウンロードリンクの取得に失敗しました" : "Failed to get download link"));
        }

        setDownloadLink(data.downloadUrl);
      } catch (err: any) {
        console.error("Error fetching download link:", err);
        setError(err.message || (locale === "ja" ? "エラーが発生しました" : "An error occurred"));
      } finally {
        setLoading(false);
      }
    };

    fetchDownloadLink();
  }, [sessionId, locale]);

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
              <div className="bg-gray-800/70 backdrop-blur-sm rounded-3xl p-10 text-center">
                <div className="mb-8">
                  <i className="fa-solid fa-check-circle text-green-400 text-6xl mb-6"></i>
                </div>
                <h2 className="text-4xl md:text-5xl font-light text-white mb-6">
                  {t.success.title}
                </h2>
                <p className="text-white/80 text-lg mb-10">
                  {t.success.message}
                </p>

                <div className="bg-gray-700/50 rounded-2xl p-8 mb-8">
                  <h3 className="text-2xl font-light text-white mb-6">
                    {t.success.downloadTitle}
                  </h3>
                  {loading ? (
                    <div className="flex items-center justify-center">
                      <i className="fa-solid fa-spinner fa-spin text-white text-2xl"></i>
                      <span className="ml-3 text-white/80">
                        {locale === "ja" ? "読み込み中..." : "Loading..."}
                      </span>
                    </div>
                  ) : error ? (
                    <p className="text-red-400 mb-4">{error}</p>
                  ) : downloadLink ? (
                    <a
                      href={downloadLink}
                      download
                      className="inline-block bg-[#8b6f7d] hover:bg-[#9b7f8d] text-white text-lg px-8 py-3 rounded-lg transition-all duration-300 mb-4"
                    >
                      <i className="fa-solid fa-download mr-2"></i>
                      {t.success.downloadButton}
                    </a>
                  ) : (
                    <p className="text-white/80 mb-4">
                      {t.success.downloadNote}
                    </p>
                  )}
                </div>

                <Link
                  href="/"
                  className="inline-block text-white/80 hover:text-white transition-colors"
                >
                  <i className="fa-solid fa-arrow-left mr-2"></i>
                  {t.success.backButton}
                </Link>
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

