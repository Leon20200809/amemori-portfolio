# Astro・Cloudflare公開構成の調査メモ

調査日：2026-11-30（日本時間）  
用途：あめもりポートフォリオの実装準備資料へ統合するための中間調査。実装・公開は未実施。

## 1. 入力条件と結論

親タスクからの入力条件は、Canva 12ページ由来の日本語イラストポートフォリオ、スマホファースト、元デザインを尊重、問い合わせフォームなし、画像はユーザー支給。この調査ではCanva本文や画像の確定作業を行っていない。

**推奨案：Astroで静的生成し、Cloudflare Workers Static Assetsで配信する。**

初期版にはSSR、Cloudflare用Astroアダプター、DB、画像変換の外部サービスを追加しない。ローカル実装・検証までの作業にCloudflareの認証情報は不要。公開先の接続は公開工程で扱う。

根拠：Astro公式は静的サイトではアダプター不要と説明している。Cloudflare公式は新規サイトにWorkers Static Assetsを推奨し、純静的サイトではWorkerスクリプトも不要としている。これは今回の「フォームなし・支給画像による閲覧サイト」に適合するという設計判断である。

- [Astro：Cloudflareアダプター](https://docs.astro.build/en/guides/integrations-guide/cloudflare/)
- [Cloudflare：Workersの推奨構成](https://developers.cloudflare.com/workers/best-practices/workers-best-practices/)

## 2. 最小構成

| 項目 | 推奨仕様 | 区分 |
|---|---|---|
| 生成方式 | Astroの静的生成 | 提案 |
| 出力先 | 既定の `dist/` | 公式仕様 |
| Cloudflare配信 | Workers Static Assets | 提案・新規サイトの公式推奨 |
| 配信ディレクトリ | `assets.directory` に `./dist` | 公式仕様 |
| サーバー用エントリーポイント | 純静的配信では不要 | 公式仕様 |
| Astro Cloudflareアダプター | 純静的構成では不要 | 公式仕様 |
| パッケージ管理 | npmとlockfileを使用。採用バージョンは実装開始時に確認・固定 | 提案 |
| 画面更新 | ファイル編集・再ビルド | 初期版の提案 |
| Cloudflare接続・CI | 公開工程で選択。今回のローカル準備の前提にしない | 提案 |

Astro公式のCloudflareガイドには、静的用のWrangler設定、`npx astro build`、`npx wrangler deploy`、Git連携時の設定が掲載されている。標準のnpmスクリプトを使う場合、ビルドは `npm run build` となる。

- [Astro：Cloudflareへのデプロイ](https://docs.astro.build/en/guides/deploy/cloudflare/)
- [Astro：開発・ビルド](https://docs.astro.build/en/develop-and-build/)

### Node.jsと依存バージョン

2026-11-30に確認した現行Astro公式のインストール案内は、**Node.js v22.23.4以上**を要求し、奇数メジャー版を非対応としている。採用するAstroの版が未確定なので、この数値を永続的なプロジェクト要件と断定せず、実装開始時に採用版の公式要件を再確認する。

実装担当は、実機のNode/npmと、採用するAstro・Wranglerの組み合わせを確認し、lockfileとREADMEに記録する。既存環境の大幅な更新や別プロジェクトへの変更は、この準備資料の範囲に含めない。

- [Astro：インストール要件](https://docs.astro.build/en/install-and-setup/)

## 3. 支給画像の取り扱い

### 公式仕様

- 最適化するローカル画像は `src/` 配下が推奨。`public/` 配下は原則そのままコピーされる。
- `Image` と `Picture` は静的ページではビルド時に画像を処理できる。`Picture` は複数形式の出し分けにも使える。
- `layout` を指定した画像は、寸法とレイアウトに応じて `srcset`・`sizes` を生成できる。実際の表示幅と前提が異なる場合は `sizes` を調整する。
- ローカル画像の寸法を推定できるため、画像領域を確保しやすい。
- SVGはSVGコンポーネントとして読み込み、HTMLへインライン出力できる。

- [Astro：画像ガイド](https://docs.astro.build/en/guides/images/)
- [Astro：Image・Picture API](https://docs.astro.build/en/reference/modules/astro-assets/)

### 今回の実装案

| 素材 | 置き場所・扱い |
|---|---|
| イラスト・作品画像 | `src/assets/` 内へ整理し、基本は `Image`。実際の表示寸法に合わせたレスポンシブ画像を生成 |
| 複数形式が必要な画像 | `Picture` を選択。WebP等への変換結果は線・文字・透過部分を原本と見比べる |
| ロゴ・装飾SVG | SVGとして使用。ビットマップ画像用の変換を一律に適用しない |
| favicon等の固定URL資産 | `public/` |
| 初期表示の主画像 | 優先読み込みを検討。他の作品は原則遅延読み込み |

作品全体を見せる画像は縦横比を保ち、指定のない切り抜きを行わない。画像内の文字をHTMLへ起こすべき部分と、作品そのものの文字を画像として保持する部分を分ける。説明が必要な作品画像にはaltを用意し、純装飾は空のaltを使用する。これらは今回の再現・アクセシビリティ方針としての提案。

Astro APIの `priority` は初期表示画像の読み込み属性を設定できる。全画像に適用する必要はない。altは必須属性で、純装飾には空文字を指定できる。

- [Astro：画像のpriority・alt](https://docs.astro.build/en/reference/modules/astro-assets/)

## 4. ローカル検証と404

### ローカルで完了できる検証

1. 開発サーバーで実装し、スマホ幅から確認する。
2. `npm run build` で静的出力を生成する。
3. `npm run preview` でビルド済み出力を確認する。
4. コードや素材を変更したら再ビルドし、再度確認する。

Astro公式によるとpreviewは直前のビルド結果を表示する。編集内容が自動的にビルド済み出力へ反映されるわけではない。また、ビルドだけで型検査を行う仕様ではないため、型検査を必要とする実装なら `astro check` を別途実行する。

- [Astro：開発・ビルド](https://docs.astro.build/en/develop-and-build/)

### 404の実装案

- `src/pages/404.astro` を設ける。Astroは `404.html` を生成できる。
- Workersは `assets.not_found_handling` を `404-page` とし、存在しないURLを404ステータスで返す。
- すべての不明URLをトップページへ200で返すSPA設定は、今回の静的ポートフォリオには採用しない。
- ローカルの見た目確認とは別に、Cloudflare上の検証工程で不存在URLと不存在画像のHTTPステータスを確認する。

根拠：Cloudflare公式は `404-page` で最寄りの `404.html` を404ステータスで返すと説明している。

- [Astro：ページと404](https://docs.astro.build/en/basics/astro-pages/)
- [Cloudflare：静的サイト生成と404](https://developers.cloudflare.com/workers/static-assets/routing/static-site-generation/)

## 5. プレビューと本番の検索設定

### 公式に確認できた事実

- Cloudflare Workersの公式Preview機能の `workers.dev` URLには `X-Robots-Tag: noindex` が付く。独自ドメインのPreviewには自動付与されない。
- Cloudflare Pagesのプレビューデプロイにも、既定で `X-Robots-Tag: noindex` が付く。
- 上記は**プレビュー用URLについての仕様**。通常の本番用 `workers.dev` や `pages.dev` URLも自動的にnoindexになる、と一般化しない。
- GoogleはmetaタグまたはHTTPヘッダーのnoindexを利用する。robots.txtでクロールを遮断するとnoindexを読み取れない場合がある。
- Astroの `site` は最終的な公開URLを設定する項目。canonicalは最終HTMLのheadへ絶対URLで出力されていることを確認する。

- [Cloudflare：Workers Previews](https://developers.cloudflare.com/workers/previews/)
- [Cloudflare：Previewの独自ドメイン](https://developers.cloudflare.com/workers/previews/custom-domains/)
- [Cloudflare：Pagesプレビューデプロイ](https://developers.cloudflare.com/pages/configuration/preview-deployments/)
- [Google：noindex](https://developers.google.com/search/docs/crawling-indexing/block-indexing)
- [Astro：site設定](https://docs.astro.build/en/reference/configuration-reference/#site)
- [Google：canonical](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)

### 今回の仕様へ採用する案

| 段階 | 検索設定 | canonical |
|---|---|---|
| ローカル・未承認の確認版 | 明示的にnoindex。公開段階の設定が未指定なら確認版扱い | localhostや仮のドメインを出力しない |
| Cloudflareの確認用URL | noindexのmetaまたはヘッダーを実物で確認。公式プレビューの自動ヘッダーも確認 | 正式URL未定なら省略。正式URLが決まっていればそのURLを使える |
| 司令官承認後の本番 | 全体に掛かるnoindexを解除し、クロールを許可 | 正式URLを絶対URLで出力 |

公開段階は、例えば `SITE_STAGE=preview / production` のような**秘密情報ではない明示設定**で扱う。名前は実装時に決めてよい。`import.meta.env.PROD` だけで判定しない。確認用のビルドも `astro build` なら通常productionモードになるため。

本番切り替え時は設定変更後に再ビルドし、HTMLのrobots/canonicalと配信ヘッダーを確認する。metaに `index` を書いても、HTTPヘッダーに残ったnoindexを解消できたことにはならない。正式URLが `workers.dev` 自体なら、そのURLまで一律にnoindexにするホスト指定を残さない。

- [Astro：環境変数とMODE/PROD](https://docs.astro.build/en/guides/environment-variables/)
- [Cloudflare：静的配信ヘッダー](https://developers.cloudflare.com/workers/static-assets/headers/)

## 6. Pagesという代替案

Cloudflare Pagesも静的サイトの配信先として利用できる。既にPagesで運用する事情がある場合は、ビルドコマンド `npm run build`、出力先 `dist` で公開可能。

ただし、現行のAstro CloudflareアダプターはPages対応を終了している。今回のようにアダプターを使用しない静的ファイルの配信と、古いアダプターを使うSSR手順を混同しない。新規の第一案はWorkersのままとする。

Pagesではルートの `404.html` を含める。公式仕様では、静的ファイルも404ページもないとルートのindex.htmlへフォールバックするため。

- [Cloudflare：Pages概要・新規Workers推奨](https://developers.cloudflare.com/pages/)
- [Cloudflare：PagesのAstroビルド設定](https://developers.cloudflare.com/pages/framework-guides/deploy-an-astro-site/)
- [Astro：アダプターのPages対応終了](https://docs.astro.build/en/guides/integrations-guide/cloudflare/)
- [Cloudflare：Pagesの404・配信動作](https://developers.cloudflare.com/pages/configuration/serving-pages/)

## 7. 未決事項と次の順序

### 忠実な画面を仕上げるまでに確認

- 使用する画像の原本と、作品ごとの説明・altに必要な情報。
- Canva 12ページをWebの何ページ・何セクションへ対応させるか。
- 原文とリンク先。問い合わせフォームを設けない場合の既存ボタンの扱い。
- 採用するAstro・Nodeの互換性とlockfileの確定。

画像が未受領でも骨格の実装は開始できる。着手条件は主仕様書を優先する。

### ローカル確認後、公開前に必要

- Cloudflare Workersを採用するか、既存事情からPagesにするか。
- 正式公開URL。独自ドメインは初期実装を進めるための必須入力ではない。
- 公開を行う担当・手順。Git連携か手動デプロイか。
- 本番用のrobots/canonicalと404の配信検証。

認証情報やCI用秘密情報を、デザイン再現・ローカル検証の開始条件として要求しない。
