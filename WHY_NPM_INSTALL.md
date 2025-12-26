# なぜnpm installが必要なのか？

## 簡単に言うと

**Next.jsやReactなどのライブラリ（コードの部品）をダウンロードするため**です。

## 詳しく説明

### 1. package.jsonとは？

`package.json`には、このプロジェクトで使うライブラリのリストが書いてあります：

```json
{
  "dependencies": {
    "react": "^18.3.1",      // React（UIを作るライブラリ）
    "react-dom": "^18.3.1",  // React DOM（ブラウザに表示する）
    "next": "^14.2.5"        // Next.js（フレームワーク）
  },
  "devDependencies": {
    "typescript": "^5.5.3",  // TypeScript（型チェック）
    "tailwindcss": "^3.4.4"  // Tailwind CSS（スタイリング）
  }
}
```

### 2. node_modulesとは？

`npm install`を実行すると、これらのライブラリが`node_modules`フォルダにダウンロードされます。

- **初回のみ必要**: プロジェクトを初めて使う時だけ
- **約200MB程度**: ライブラリのサイズ
- **時間**: 1-3分程度（ネットワーク速度による）

### 3. なぜ必要なのか？

Next.jsやReactのコードは、GitHubにアップロードする時は**含めません**（`.gitignore`で除外）。

理由：
- ファイル数が数万個になる
- サイズが大きい（200MB以上）
- GitHubの容量を無駄に使う

そのため、他の人がプロジェクトを使う時は、`npm install`でライブラリをダウンロードする必要があります。

### 4. アナロジー（例え）

- **package.json** = レシピ（材料リスト）
- **npm install** = 材料を買いに行く
- **node_modules** = 買ってきた材料を置く冷蔵庫
- **npm run dev** = 料理を始める

材料（ライブラリ）がないと、料理（開発）ができません！

## まとめ

- `npm install` = ライブラリをダウンロードするコマンド
- 初回のみ必要（`node_modules`が存在すれば不要）
- 時間は1-3分程度
- これがないと`npm run dev`が動かない


