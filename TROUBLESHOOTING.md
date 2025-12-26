# トラブルシューティング

## エラー: `EPERM: operation not permitted 0.0.0.0:3000`

### 原因
ポート3000へのアクセス権限がない、または既に使用されている

### 解決方法

#### 方法1: 別のポートで起動（推奨）

`package.json`を更新して、デフォルトでポート3001を使用するようにしました。

```bash
npm run dev
```

これで `http://localhost:3001` でアクセスできます。

#### 方法2: 手動でポートを指定

```bash
PORT=3001 npm run dev
```

または

```bash
npx next dev -p 3001
```

#### 方法3: ポート3000を使用しているプロセスを終了

```bash
# ポート3000を使用しているプロセスを確認
lsof -i :3000

# プロセスを終了（PIDを確認してから）
kill -9 <PID>
```

## エラー: `Cannot find module 'next'`

### 原因
`node_modules`が存在しない、または破損している

### 解決方法

```bash
# node_modulesを削除
rm -rf node_modules

# package-lock.jsonも削除（オプション）
rm package-lock.json

# 再インストール
npm install
```

## エラー: `npm install`が失敗する

### 原因
ネットワークの問題、npmキャッシュの問題

### 解決方法

```bash
# npmキャッシュをクリア
npm cache clean --force

# 再インストール
npm install
```

## エラー: `Module not found: Can't resolve '@/components/...'`

### 原因
TypeScriptのパスエイリアスが正しく設定されていない

### 解決方法

`tsconfig.json`を確認：

```json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./*"]
    }
  }
}
```

## 開発サーバーが起動しない

### 確認事項

1. **node_modulesが存在するか**
   ```bash
   ls -la node_modules
   ```

2. **package.jsonが正しいか**
   ```bash
   cat package.json
   ```

3. **ポートが使用されていないか**
   ```bash
   lsof -i :3000
   lsof -i :3001
   ```

4. **Next.jsがインストールされているか**
   ```bash
   npm list next
   ```

## よくある質問

### Q: なぜ毎回npm installが必要なの？

A: **初回のみ必要**です。`node_modules`フォルダが存在すれば、再度インストールする必要はありません。

### Q: node_modulesをGitHubにアップロードする必要がある？

A: **いいえ**。`.gitignore`で除外されています。他の人が`npm install`でインストールします。

### Q: ポート3000と3001の違いは？

A: どちらでも同じです。3000が使えない場合に3001を使います。


