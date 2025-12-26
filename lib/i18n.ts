export type Locale = 'ja' | 'en';

export const translations = {
  ja: {
    // メニュー
    menu: {
      home: 'HOME',
      problems: 'お悩み',
      reasons: '選ばれる理由',
      voice: 'お客様の声',
      services: 'メニュー',
      gallery: 'スタイリスト',
      reservation: '予約',
    },
    // ホームページ
    home: {
      announcement: '2025年1月 新春キャンペーン実施中！',
      more: 'More',
      heroTitle: '髪が整うと、気持ちまで軽くなる。',
      heroSubtitle: '丁寧なカウンセリングで、あなたに似合うスタイルをご提案します。',
      ctaButton: 'WEB予約（フォームを開く）',
    },
    // サービスページ
    services: {
      title: 'サービス・料金',
      menuTitle: 'メニュー一覧',
      cut: 'カット',
      color: 'カラー',
      perm: 'パーマ',
      treatment: 'トリートメント',
      salonInfo: 'サロン情報',
      hours: '営業時間',
      closed: '定休日',
      address: '住所',
      phone: '電話',
      hoursValue: '10:00-20:00',
      closedValue: '火曜日',
      addressValue: '東京都渋谷区神宮前1-1-1',
      phoneValue: '03-1234-5678',
      price: {
        cut: '¥5,000〜',
        color: '¥8,000〜',
        perm: '¥10,000〜',
        treatment: '¥3,000〜',
      },
    },
    // スタイリスト
    stylists: {
      title: 'スタイリスト紹介',
      topStylist: 'トップスタイリスト',
    },
    // ギャラリーページ
    gallery: {
      title: 'スタイリスト',
      description: '当サロンで施術させていただいたスタイルの一部をご紹介いたします。\nお客様一人ひとりに合わせた、オーダーメイドのヘアスタイルをご提案いたします。',
      styleExamples: '施術例',
      captions: {
        1: 'ショートヘア（前髪あり）',
        2: 'ショートヘア（前髪なし）',
        3: 'ストレートボブ',
        4: 'ウェーブボブ',
        5: 'ストレートミディアム',
        6: 'レイヤーミディアム',
        7: 'ストレートロング',
        8: 'ウェーブロング',
        9: '明るいカラー',
        10: '暗めのカラー',
      },
    },
    // 予約ページ
    reservation: {
      title: '予約',
      description: 'ご予約・お問い合わせは、以下のフォームよりお願いいたします。\nお電話でのご予約も承っております。03-1234-5678',
      formTitle: '予約フォーム',
      demoNote: '※デモ用フォームです。送信内容は実際の予約ではありません。',
      formDescription: '下のボタンから予約フォームを開いてください。',
      ctaButton: 'WEB予約（フォームを開く）',
      name: 'お名前',
      phone: '電話番号',
      email: 'メールアドレス',
      datetime: '希望日時',
      menu: '希望メニュー',
      request: 'ご要望',
      selectMenu: '選択してください',
      menuOptions: {
        cut: 'カット',
        color: 'カラー',
        perm: 'パーマ',
        treatment: 'トリートメント',
        cutColor: 'カット+カラー',
      },
      submit: '予約内容を確認する',
      accessInfo: 'アクセス情報',
      requestPlaceholder: 'ご要望やご質問がございましたら、お気軽にお書きください。',
      mapsNote: '※ Google Mapsの埋め込みは、実際の住所を取得してから設定してください。',
    },
    // フッター
    footer: {
      copyright: 'Copyright© Salon de Marie',
    },
    // 購入ページ
    purchase: {
      title: 'テンプレートを購入',
      productName: 'Beauty Salon Next.js Template',
      price: '$29',
      buyButton: '購入 - $29',
      description: 'Next.js 14 + TypeScript + Tailwind CSSで構築されたモダンな美容室向けウェブサイトテンプレート',
      features: {
        title: '含まれる機能',
        feature1: 'Next.js 14 + TypeScript',
        feature2: 'Tailwind CSS',
        feature3: '完全レスポンシブデザイン',
        feature4: '多言語対応（日本語/英語）',
        feature5: 'Google Maps統合',
        feature6: 'お問い合わせフォーム',
      },
    },
    // 購入完了ページ
    success: {
      title: '購入ありがとうございます',
      message: 'ご購入いただき、ありがとうございます！',
      downloadTitle: 'ダウンロード',
      downloadButton: 'テンプレートをダウンロード',
      downloadNote: 'ダウンロードリンクはメールでもお送りいたします。',
      backButton: 'ホームに戻る',
    },
  },
  en: {
    // メニュー
    menu: {
      home: 'HOME',
      problems: 'Concerns',
      reasons: 'Why Us',
      voice: 'Reviews',
      services: 'Menu',
      gallery: 'Stylist',
      reservation: 'Reservation',
    },
    // ホームページ
    home: {
      announcement: 'New Year Campaign January 2025!',
      more: 'More',
      heroTitle: 'When your hair is styled, your mood lightens.',
      heroSubtitle: 'We offer careful consultation to propose a style that suits you.',
      ctaButton: 'Book Online (Open Form)',
    },
    // サービスページ
    services: {
      title: 'Services & Pricing',
      menuTitle: 'Menu List',
      cut: 'Cut',
      color: 'Color',
      perm: 'Perm',
      treatment: 'Treatment',
      salonInfo: 'Salon Information',
      hours: 'Hours',
      closed: 'Closed',
      address: 'Address',
      phone: 'Phone',
      hoursValue: '10:00 AM - 8:00 PM',
      closedValue: 'Tuesday',
      addressValue: '123 Fifth Avenue, New York, NY 10001',
      phoneValue: '212-123-4567',
      price: {
        cut: '$80〜',
        color: '$120〜',
        perm: '$150〜',
        treatment: '$50〜',
      },
    },
    // スタイリスト
    stylists: {
      title: 'Our Stylists',
      topStylist: 'Top Stylist',
    },
    // ギャラリーページ
    gallery: {
      title: 'Stylist',
      description: 'Here are some of the styles we have created at our salon.\nWe offer bespoke hairstyles tailored to each client.',
      styleExamples: 'Style Examples',
      captions: {
        1: 'Short Hair (with bangs)',
        2: 'Short Hair (no bangs)',
        3: 'Straight Bob',
        4: 'Wavy Bob',
        5: 'Straight Medium',
        6: 'Layered Medium',
        7: 'Straight Long',
        8: 'Wavy Long',
        9: 'Light Color',
        10: 'Dark Color',
      },
    },
    // 予約ページ
    reservation: {
      title: 'Reservation',
      description: 'Please use the form below to make a reservation or contact us.\nYou can also call us at 212-123-4567',
      formTitle: 'Reservation Form',
      demoNote: '※This is a demo form. Submissions are not actual reservations.',
      formDescription: 'Open the reservation form from the button below.',
      ctaButton: 'Open Reservation Form',
      name: 'Name',
      phone: 'Phone Number',
      email: 'Email Address',
      datetime: 'Preferred Date & Time',
      menu: 'Preferred Service',
      request: 'Special Requests',
      selectMenu: 'Please select',
      menuOptions: {
        cut: 'Cut',
        color: 'Color',
        perm: 'Perm',
        treatment: 'Treatment',
        cutColor: 'Cut + Color',
      },
      submit: 'Confirm Reservation',
      accessInfo: 'Access Information',
      requestPlaceholder: 'Please let us know if you have any special requests or questions.',
      mapsNote: '※ Please add Google Maps embed after obtaining the actual address.',
    },
    // フッター
    footer: {
      copyright: 'Copyright© Salon de Marie',
    },
    // 購入ページ
    purchase: {
      title: 'Buy Template',
      productName: 'Beauty Salon Next.js Template',
      price: '$29',
      buyButton: 'Buy - $29',
      description: 'Modern website template for beauty salons built with Next.js 14 + TypeScript + Tailwind CSS',
      features: {
        title: 'Features Included',
        feature1: 'Next.js 14 + TypeScript',
        feature2: 'Tailwind CSS',
        feature3: 'Fully Responsive',
        feature4: 'Multi-language Support (EN/JP)',
        feature5: 'Google Maps Integration',
        feature6: 'Contact Form',
      },
    },
    // 購入完了ページ
    success: {
      title: 'Thank you for your purchase',
      message: 'Thank you for your purchase!',
      downloadTitle: 'Download',
      downloadButton: 'Download Template',
      downloadNote: 'Download link will also be sent to your email.',
      backButton: 'Back to Home',
    },
  },
} as const;

