# あめもり Illustration Portfolio

イラストレーター「あめもり」の作品を紹介するポートフォリオサイト。Canvaの原稿・作品をもとに、スマートフォンでも閲覧しやすい1ページ構成で制作しています。

**公開サイト：** https://amemory.kindlyhearted666.workers.dev/

## 技術構成

- **Astro 7**：静的サイト生成（SSG）
- **Cloudflare Workers**：静的アセット配信（`dist/`）
- **GitHub**：`main`へのマージ後、Cloudflare Workers Buildsで自動公開

## ローカル開発

Node.js **22.23.4以上**が必要です。

```bash
npm ci
npm run dev
```

公開用のビルド・確認：

```bash
npm run build
npm run preview
```

## 主な構成

| パス | 役割 |
| --- | --- |
| `src/pages/index.astro` | ページ全体の構成 |
| `src/components/sections/` | 各作品章のAstroコンポーネント |
| `src/data/portfolio.ts` | 10章のタイトル・アンカー定義 |
| `src/assets/works/` | 掲載作品の画像 |
| `src/styles/portfolio.css` | 共通スタイル・レスポンシブ表示 |
| `public/` | ファビコンなどの公開ファイル |
| `wrangler.jsonc` | Worker名・静的配信設定 |
| `docs/` | 実装仕様・素材対応・検証記録 |

## 開発・公開フロー

1. 任務ごとに作業ブランチとDraft PRを作成
2. 実装・ビルド検証・レビューを同じPRで実施
3. 承認後、`main`にマージして自動公開を確認
4. 完了した作業ブランチを削除

原稿・掲載内容は**Canva**、原画は**受け渡しGoogle Drive**を基準とします。作業上の詳細は [docs/README.md](docs/README.md) を参照してください。
