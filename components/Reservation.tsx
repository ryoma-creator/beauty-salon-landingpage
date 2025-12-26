"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import { FORM_URL } from "@/lib/constants";

export default function Reservation() {
  const { t, locale } = useLanguage();
  const isJa = locale === "ja";

  return (
    <section id="access" className="bg-white py-16 md:py-24 relative z-20">
      <div className="mx-auto max-w-2xl px-4">
        <p className="text-sm text-gray-600 mb-6 text-center">
          {t.reservation.demoNote}
        </p>

        <h2 className="text-3xl md:text-4xl lg:text-5xl font-light text-gray-800 text-center mb-8 md:mb-12 pb-4 border-b border-gray-300">
          {t.reservation.title}
        </h2>

        <div className="bg-white rounded-xl p-6 md:p-8 border border-gray-200 shadow-sm">
          <p className="text-gray-700 mb-6 text-center">
            {t.reservation.formDescription}
          </p>

          <div className="flex justify-center">
            <a
              href={FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full px-8 py-3 text-sm md:text-base font-medium bg-[#8b6f7d] text-white hover:opacity-90 transition relative z-10"
            >
              {t.reservation.ctaButton}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
