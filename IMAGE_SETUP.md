# 画像セットアップ手順

## ⚠️ 重要：画像のダウンロードについて

**AI（Claude）は画像をダウンロードできません。** 以下の手順で手動で画像を配置してください。

## 📋 必要な画像一覧

### 必須画像（4枚）

1. **スライドショー用画像（3枚）**
   - `public/images/1.jpg` - サロンの外観・入口
   - `public/images/2.jpg` - サロンの内装
   - `public/images/3.jpg` - スタイリストが施術している様子

2. **ロゴ画像（1枚）**
   - `public/images/logo.png` - サロンのロゴ

### ギャラリー用画像（10枚）

- `public/images_sample/gallery-1.jpg` - ショートヘア（前髪あり）
- `public/images_sample/gallery-2.jpg` - ショートヘア（前髪なし）
- `public/images_sample/gallery-3.jpg` - ストレートボブ
- `public/images_sample/gallery-4.jpg` - ウェーブボブ
- `public/images_sample/gallery-5.jpg` - ストレートミディアム
- `public/images_sample/gallery-6.jpg` - レイヤーミディアム
- `public/images_sample/gallery-7.jpg` - ストレートロング
- `public/images_sample/gallery-8.jpg` - ウェーブロング
- `public/images_sample/gallery-9.jpg` - 明るいカラー
- `public/images_sample/gallery-10.jpg` - 暗めのカラー

## 🔍 画像の取得方法

### 方法1: O-DAN（日本語、無料）

1. https://o-dan.net/ja/ にアクセス
2. 検索: "美容室" → 3枚取得
   - サロン外観
   - サロン内装
   - 施術風景
3. 検索: "ヘアスタイル" → 10枚取得
   - ショート 2枚
   - ボブ 2枚
   - ミディアム 2枚
   - ロング 2枚
   - カラー 2枚

### 方法2: Unsplash（英語、無料）

1. https://unsplash.com にアクセス
2. 検索ワード:
   - "Asian beauty salon"
   - "hairstyle women"
   - "hair color"
   - "hair salon interior"

### 方法3: Canva（ロゴ作成）

1. https://canva.com にアクセス
2. 新規デザイン → "Logo" を選択
3. テキスト: "Salon de Marie"
4. フォント: おしゃれな筆記体
5. ダウンロード: PNG形式、透明背景

## 📁 画像の配置手順

### Step 1: 画像をダウンロード

上記の方法で画像をダウンロードし、一時フォルダに保存します。

例: `~/Downloads/salon-images/`

### Step 2: ファイル名を変更

以下のようにリネームしてください：

```
hero-1.jpg → 1.jpg（スライドショー1枚目）
hero-2.jpg → 2.jpg（スライドショー2枚目）
hero-3.jpg → 3.jpg（スライドショー3枚目）
logo.png → logo.png（ロゴ）
gallery-1.jpg → gallery-1.jpg（ギャラリー1枚目）
gallery-2.jpg → gallery-2.jpg（ギャラリー2枚目）
...（以下同様）
```

### Step 3: プロジェクトに配置

ターミナルで以下のコマンドを実行：

```bash
# スライドショー用画像
cp ~/Downloads/salon-images/1.jpg public/images/1.jpg
cp ~/Downloads/salon-images/2.jpg public/images/2.jpg
cp ~/Downloads/salon-images/3.jpg public/images/3.jpg

# ロゴ
cp ~/Downloads/salon-images/logo.png public/images/logo.png

# ギャラリー用画像
cp ~/Downloads/salon-images/gallery-*.jpg public/images_sample/
```

または、Finderで直接ドラッグ&ドロップでもOKです。

## ✅ 完了後の確認

画像が正しく配置されているか確認：

```bash
# スライドショー用画像
ls public/images/1.jpg
ls public/images/2.jpg
ls public/images/3.jpg
ls public/images/logo.png

# ギャラリー用画像
ls public/images_sample/gallery-*.jpg
```

## 🎨 画像がない場合の動作

画像が配置されていない場合：
- スライドショー: 背景が表示されない（黒い画面）
- ロゴ: 画像が表示されない（altテキストのみ）
- ギャラリー: 画像が表示されない（エラーになる可能性）

**必ず画像を配置してから動作確認してください。**

## 📝 注意事項

1. **画像のサイズ**
   - スライドショー用: 1920x1080px推奨
   - ロゴ: 200x200px推奨
   - ギャラリー用: 自由（ただし大きすぎると読み込みが遅くなります）

2. **画像の形式**
   - JPG: 写真に適している
   - PNG: ロゴや透明背景が必要な場合
   - WebP: より軽量（対応ブラウザのみ）

3. **動画について**
   - 今回は動画は不要です
   - 画像のみで完結します


