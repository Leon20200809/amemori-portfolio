# あめもりポートフォリオ 実装資料

作成日：2026-11-30（日本時間）  
更新日：2026-12-01（日本時間）  
版：0.3 — 受領済み素材から章の本文を順次実装

Canvaを忠実にWeb化するための実装資料です。Astroの初期化とCloudflareの公開基盤は準備済み。掲載画像は段階的に受け取り、確認できた素材から実装します。

## 現在工程の優先資料

**現在の作業範囲・順番・素材の対応状況は[実装キュー](implementation-queue.md)を最優先で参照してください。** 第1段階の「表紙・骨格のみ」という記述は当時の範囲であり、現在の章本文の実装を制限しません。原稿・技術構成・背景・10章の掲載順は維持します。

## 現在地と今回の範囲

- Astro `^7.4.13`、Node要件 `>=22.23.4`、lockfileは既に設定済みです。既存構成を引き継ぎます。
- Workers Static Assetsを採用済みです。ルートの`wrangler.jsonc`は`name: amemori-portfolio`、`assets.directory: ./dist`。`main`へのpushから自動ビルド・デプロイまで確認済みです（確認コミット：`dcf22f2`）。
- 公開基盤のURL：https://amemori-portfolio.kindlyhearted666.workers.dev/
- **司令官の順次実装指示に基づく、今回の着手順は、p03 ABOUT ME（9点）→p06 季節の挨拶（5点）→p09 ゲームイラスト（原稿に対応済みの3場面＋本文）です。** p09の原稿内2場面は未照合であり、別の到着1点で穴埋めしません。以後も届いた章を原稿と照合し、順次実装します。実装順をWeb上の章順に置き換えないでください。
- `eacf7c4`で第1段階の表紙・共通レイアウト・目次・10章の骨格と、ファイル分割・スクロールスパイ・目次ホバー時の文字色変更まで実装済みです。表紙・ナビだけを `75ba7cd` で確定し、[PR #3](https://github.com/Leon20200809/amemori-portfolio/pull/3) で `main`（`90d39e5`）へマージ済みです。
- 章本文は `feat/chapter-content`／[Draft PR #2](https://github.com/Leon20200809/amemori-portfolio/pull/2) で分離します。旧PR #1は閉じました。章本文の `main` へのマージ・公開は別途司令官の承認後です。
- 素材の受け渡し先：[Google Driveフォルダ](https://drive.google.com/drive/folders/1bEgawsvR54VWO3TCKXqJsVKPv8cRXzU0)。`page01_表紙`内の[表紙.png](https://drive.google.com/file/d/1o0KOvaBh15S8j5FZpbbADN2xPy5CfQZa/view)（2,522,664 bytes）は存在とリンク所持者のアクセス権を確認済みです。`8f04ce1`で`src/assets/works/cover.png`へ取り込み、受領表の`P01-A`を更新済みです。他章の最新の対応状況は実装キューを参照してください。
- 素材の正本はDriveです。司令官がCanva書き出し画像一式を破棄済みのため、Muse報告にある取得済み50点は現在の素材在庫に数えません。Canvaは原文・配置の参照に使います。Museは既存の素材到着監視を担当し、LRが照合済みのDrive原画で実装します。

## 最初に読む順番

1. [実装キュー](implementation-queue.md)：現在の承認済み範囲・順番・素材対応・残件。
2. [主仕様書](amemori-implementation-brief.md)：原稿の対応、既存構成、表示ルール、第1段階の記録。
3. [採用済みの目次構成](navigation-proposal.md)：PC左Sticky目次とSP上部の開閉目次。
4. [Canva監査](source/canva-audit.md)：必要な箇所の原稿構造、読み順、画像、文字とリンクの確認結果。
5. [原稿の確認台帳](content-decisions.md)：原文の誤字・仮置き候補と未確定リンク。
6. [画像受領表](asset-intake.csv)：作品のまとまりを28区分で整理。28ファイルの提出を意味しません。
7. [Slack指示案](amemori-lr-slack-draft.md)：第1段階の開始指示。現在の範囲は実装キューを優先します。

## 証拠と補助資料

| ファイル | 用途 |
| --- | --- |
| source/canva-original-text.md | 134個の非空テキストをそのまま記録 |
| source/canva-design-structure.json | 全12ページの構造、座標、文字装飾、画像参照 |
| source/canva-audit-index.json | 原文・画像ID・リンクの索引 |
| source/link-check.md | 外部リンクの到達確認と未確認範囲 |
| source/visual-reference-notes.md | 表紙・密度の高い章の見た目を確認した記録 |
| research/hosting-evidence.md | Astro・Cloudflareの公式資料に基づく構成案 |
| review/preparation-verification.md | 資料の整合性・レビュー指摘への対応結果 |

## 前提の優先順位

ユーザーの最新指示が最優先です。現在の作業範囲・順番・素材状況は実装キューを基準にし、本READMEと主仕様書は共通方針・原稿の参照に使います。リポジトリにAGENTS.mdはありません。原文の文字列はCanvaとsource内の記録を参照し、必要な箇所を照合します。

縦長1ページ、Astroの静的生成、Workers Static Assets、PC左Sticky／SP開閉目次は採用済みです。各章の細かな段組みや画像配置は、後続で素材に合わせて調整します。

素材が未受領の章は見出しとアンカーの骨格に留め、架空の作品や「画像未受領」等の内部向け案内を閲覧者の画面へ出しません。正式フォントが未確認なら利用可能な近い書体で進め、差分を報告します。全素材・正式フォント・独自ドメインの確定を待つ必要はありません。

速度を優先し、チェックサム検証や資料全体の再監査を着手・提出条件にしません。今回の検証はbuild後のpreview、390px／1280pxのスクリーンショット、320pxの横はみ出し、目次リンクとキーボード操作を中心にします。現在のscriptsにないcheckや新しいテスト環境の導入は必須にしません。

## 画像受領表の更新

司令官はDriveフォルダへ元のファイル名のまま段階的に支給できます。ZIPやページ番号のフォルダ分けも任意で利用できます。表の区分は受領後に統合・分割し、実ファイル名・寸法・透過・alt・切り抜きの情報は実画像を見てから埋めます。未受領は対応表で管理します。

原稿の155種類のmediaIdには装飾や再利用が含まれます。この数を提出ファイル数にしないでください。

## 完了範囲と後続作業

原稿読取、Astroと公開基盤の準備に加え、`eacf7c4`で第1段階の実装まで完了しています。現在は実装キューの順に章の本文・作品配置を追加します。全章の完成や正式公開に向けたSEO等の確認を、各章への着手条件にはしません。章本文のmainへの反映は司令官承認後です。

sourceやresearchの参照資料は公開用distへコピーするものではありません。実装担当が参照する資料として扱ってください。

