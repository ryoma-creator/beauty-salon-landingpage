import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#FFB6C1", // ピンク
          inverse: "#fff",
        },
        background: "#FFF5F7", // 淡いピンク
      },
      fontFamily: {
        sans: ['"Noto Sans JP"', "sans-serif"],
        jost: ['"Jost"', "sans-serif"],
      },
      screens: {
        // 元のCSSのカスタムブレークポイントを再現
        // 600px以上: ヘッダーサイズ変更など
        'xs': '600px',
        // 700px以上: お知らせブロック、mainコンテンツのマージン
        'sm-custom': '700px',
        // 900px以上: フォントサイズ、テーブル幅
        'md-custom': '900px',
        // 1000px以上: mainコンテンツのマージン、ポートフォリオのカラム数
        'lg-custom': '1000px',
      },
    },
  },
  plugins: [],
};
export default config;

