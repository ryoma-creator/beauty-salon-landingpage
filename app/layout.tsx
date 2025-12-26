import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/contexts/LanguageContext";

export const metadata: Metadata = {
  title: "Salon de Marie | 東京都渋谷区の美容室",
  description: "Salon de Marieは、東京都渋谷区神宮前にある美容室です。お客様一人ひとりに合わせたオーダーメイドのヘアスタイルをご提案いたします。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
        <head>
        <link 
            rel="stylesheet" 
            href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" 
            crossOrigin="anonymous" 
            referrerPolicy="no-referrer"
        />
        <link 
            rel="stylesheet" 
            href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/brands.min.css" 
            crossOrigin="anonymous" 
            referrerPolicy="no-referrer"
        />
</head>
      <body>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}