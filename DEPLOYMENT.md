# デプロイ手順

## 完了した修正

### 1. サイドバーのロゴ表示
- ロゴに白いフィルターを適用（`filter: brightness(0) invert(1)`）
- パディングを追加して表示を改善

### 2. ホーム画面の背景画像
- ギャラリー画像（gallery-1.jpg, gallery-2.jpg, gallery-3.jpg）を使用
- スライドショーが正常に動作

### 3. 他のページの背景画像
- Profile, Portfolio, Contactページにパララックス風の背景を追加
- `backgroundAttachment: "fixed"`でパララックス効果を実現
- z-indexを調整してコンテンツが前面に表示されるように修正

### 4. プロジェクト名の変更
- `tp-biz52-nextjs` → `salon-de-marie-lp`

## GitHubへのデプロイ手順

```bash
# 1. Gitリポジトリを初期化（まだの場合）
git init

# 2. すべてのファイルをステージング
git add .

# 3. 初回コミット
git commit -m "Initial commit: Salon de Marie beauty salon LP"

# 4. GitHubでリポジトリを作成後、リモートを追加
git remote add origin https://github.com/YOUR_USERNAME/salon-de-marie-lp.git

# 5. メインブランチにプッシュ
git branch -M main
git push -u origin main
```

## Vercelへのデプロイ手順

### 方法1: Vercel CLIを使用

```bash
# 1. Vercel CLIをインストール（未インストールの場合）
npm i -g vercel

# 2. Vercelにログイン
vercel login

# 3. プロジェクトをデプロイ
vercel

# 4. 本番環境にデプロイ
vercel --prod
```

### 方法2: Vercel Web UIを使用

1. [Vercel](https://vercel.com)にアクセスしてログイン
2. "New Project"をクリック
3. GitHubリポジトリを選択（またはGitHubと連携）
4. プロジェクト設定：
   - **Framework Preset**: Next.js
   - **Root Directory**: `./`（デフォルト）
   - **Build Command**: `npm run build`（デフォルト）
   - **Output Directory**: `.next`（デフォルト）
5. "Deploy"をクリック

### 環境変数（必要に応じて）

現在、環境変数は不要ですが、将来的に追加する場合はVercelのダッシュボードで設定できます。

## 注意事項

- 開発サーバーは `http://localhost:3001` で実行中
- 本番ビルドは `npm run build` で確認できます
- TypeScriptの型チェックは `npm run lint` で実行できます


