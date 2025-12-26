# セットアップガイド

## 開発サーバーの起動方法

### 1. 依存関係のインストール

```bash
npm install
```

もしエラーが出る場合は、以下を試してください：

```bash
# npmキャッシュをクリア
npm cache clean --force

# 再度インストール
npm install
```

### 2. 開発サーバーの起動

```bash
npm run dev
```

### 3. ブラウザで確認

ブラウザで以下のURLを開いてください：

```
http://localhost:3000
```

## よくあるエラーと解決方法

### `ERR_CONNECTION_REFUSED` エラー

**原因**: 開発サーバーが起動していない

**解決方法**:
1. ターミナルで `npm run dev` を実行
2. サーバーが起動するまで待つ（通常10-20秒）
3. `Ready - started server on 0.0.0.0:3000` というメッセージが表示されたらOK

### ポート3000が既に使用されている

**解決方法**:
```bash
# 別のポートで起動
PORT=3001 npm run dev
```

### モジュールが見つからないエラー

**解決方法**:
```bash
# node_modulesを削除して再インストール
rm -rf node_modules
npm install
```

## ビルドとデプロイ

### 本番用ビルド

```bash
npm run build
```

### ビルドの起動

```bash
npm start
```

## GitHubへのアップロード手順

### 1. GitHubリポジトリを作成

1. GitHubにログイン
2. 右上の「+」→「New repository」
3. リポジトリ名を入力（例: `beauty-salon-lp-nextjs`）
4. 「Create repository」をクリック

### 2. ローカルでGitを初期化

```bash
# Gitを初期化（まだ初期化していない場合）
git init

# ファイルをステージング
git add .

# 初回コミット
git commit -m "Initial commit: Next.js 14 + TypeScript + Tailwind CSS"

# リモートリポジトリを追加（YOUR_USERNAMEとYOUR_REPO_NAMEを置き換え）
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

# プッシュ
git branch -M main
git push -u origin main
```

### 3. Vercelでデプロイ（推奨）

1. [Vercel](https://vercel.com)にアクセス
2. GitHubアカウントでログイン
3. 「New Project」をクリック
4. GitHubリポジトリを選択
5. 「Deploy」をクリック

自動的にデプロイされ、URLが発行されます！


