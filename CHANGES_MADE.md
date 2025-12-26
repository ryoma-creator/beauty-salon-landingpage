# 美容室LP向けの変更内容

## ✅ 完了した変更

### 1. カラースキーム変更
- **メインカラー**: `#448db3`（青）→ `#FFB6C1`（ピンク）
- **背景色**: `#3f6172`（ダークグレー）→ `#FFF5F7`（淡いピンク）
- **テキスト色**: 白 → グレー（`text-gray-800`）

### 2. メニュー名変更
- `PROFILE` → `SERVICES`（サービス・料金）
- `PORTFOLIO` → `GALLERY`（スタイルギャラリー）
- `CONTACT` → `RESERVATION`（ご予約・お問い合わせ）
- アイコンも変更（はさみ、画像、カレンダー）

### 3. テキスト内容変更

#### ホームページ
- お知らせ: "2025年1月 新春キャンペーン実施中！"

#### サービス・料金ページ（PROFILE → SERVICES）
- タイトル: "サービス・料金"
- メニュー一覧:
  - カット: ¥5,000〜
  - カラー: ¥8,000〜
  - パーマ: ¥10,000〜
  - トリートメント: ¥3,000〜
- サロン情報:
  - 営業時間: 10:00-20:00
  - 定休日: 火曜日
  - 住所: 東京都渋谷区神宮前1-1-1
  - 電話: 03-1234-5678

#### スタイルギャラリー（PORTFOLIO → GALLERY）
- タイトル: "スタイルギャラリー"
- 説明文を美容室向けに変更
- ギャラリー画像を10枚に変更（gallery-1.jpg 〜 gallery-10.jpg）
- キャプションを各スタイル名に変更

#### ご予約・お問い合わせ（CONTACT → RESERVATION）
- タイトル: "ご予約・お問い合わせ"
- フォーム項目:
  - お名前※
  - 電話番号※
  - メールアドレス
  - 希望日時※（datetime-local）
  - 希望メニュー（選択式）
  - ご要望（テキストエリア）
- アクセス情報を追加

### 4. メタデータ変更
- タイトル: "Salon de Marie | 東京都渋谷区の美容室"
- 説明: 美容室向けの説明文

### 5. フッター変更
- "Copyright© Sample Site" → "Copyright© Salon de Marie"

### 6. ロゴのaltテキスト変更
- "あなたのサイト名" → "Salon de Marie"

## 📋 画像の配置が必要

以下の画像を手動で配置してください：

1. **スライドショー用（3枚）**
   - `public/images/1.jpg` - サロン外観
   - `public/images/2.jpg` - サロン内装
   - `public/images/3.jpg` - 施術風景

2. **ロゴ（1枚）**
   - `public/images/logo.png`

3. **ギャラリー用（10枚）**
   - `public/images_sample/gallery-1.jpg` 〜 `gallery-10.jpg`

詳細は `IMAGE_SETUP.md` を参照してください。

## 🎨 カラーテーマ

```typescript
primary: "#FFB6C1"      // ピンク
background: "#FFF5F7"   // 淡いピンク
text: "gray-800"        // グレー
```

## 📝 次のステップ

1. **画像をダウンロード**
   - O-DANやUnsplashから画像を取得
   - 詳細は `IMAGE_SETUP.md` を参照

2. **画像を配置**
   - `public/images/` にスライドショー用画像
   - `public/images/logo.png` にロゴ
   - `public/images_sample/` にギャラリー用画像

3. **動作確認**
   ```bash
   npm run dev
   ```
   - `http://localhost:3001` で確認

4. **カスタマイズ**
   - サロン情報を実際の情報に変更
   - 料金を実際の料金に変更
   - Google Mapsを埋め込み（実際の住所を取得後）


