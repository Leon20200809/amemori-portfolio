# あめもりポートフォリオ 実装資料

作成日：2026-11-30（日本時間）  
更新日：2026-12-02（日本時間）  
版：0.7 — 最新Canva・Drive同期（PR #6拡張）

Canvaの作品・文章・世界観を保ちながら、作品を見やすいWebサイトにするための実装資料です。AstroとCloudflareの公開基盤、表紙・目次・8章の本文は実装済みです。

## 現在工程の優先資料

**今回の更新範囲・確認条件は[Canva・Drive最新版同期](canva-drive-sync-2026-12-03.md)を最優先で参照してください。** 司令官の2026-12-03指示で、PR #6の既存ブランチを使い、改名対応に加え、新たに到着した原画と最新版Canvaを照合してWebに反映します。改名の[元指示書](character-name-sync.md)は履歴として残します。

## 現在地と今回の範囲

- Astro `^7.4.13`、Node要件 `>=22.23.4`、lockfileを引き継ぎます。Workers Static Assetsの出力は `./dist`。初期化や公開基盤の作り直しは不要です。
- 表紙・ナビはPR #3で `main@90d39e5` へ、章本文・目次下の3リンクは[PR #2](https://github.com/Leon20200809/amemori-portfolio/pull/2)で `main@77270b2` へマージ済みです。
- 実装済みはABOUT ME・絵本・季節の挨拶・キャラクター・地域・ゲーム・イラスト素材・SNSの8章です。LINE・Discordは現時点で見出し・アンカーだけですが、Driveに2026-12-02以降素材が到着しており、今回の同期対象です。未照合画像は[受領表](asset-intake.csv)で管理します。
- **PR #7（誤字・リスト表示修正）まで `main@2956a5d` にマージ済み。現在の作業先は `fix/character-names-canva` のDraft PR #6です。** まず最新mainを取り込み、PR #7の修正を保持した上で、Canva・Drive最新版の画像・作品紹介を同期します。未照合画像の推測掲載は禁止です。
- 作業ブランチへの通常pushで実装と比較画像を届けます。Cloudflare設定の再確認をpush条件にしません。今回のmainへのマージ・公開は司令官の確認後です。
- 公開URL：https://amemori-portfolio.kindlyhearted666.workers.dev/
- 素材の正本は[受け渡しDrive](https://drive.google.com/drive/folders/1bEgawsvR54VWO3TCKXqJsVKPv8cRXzU0)です。Canva書き出し画像一式は司令官が破棄済みのため、過去の取得数を現在の素材在庫に数えません。Canvaは原文・配置の参照に使います。
- Museは既存の素材到着監視と第三者レビュー、参謀は判断と指示、LRは実装と検証、司令官は見た目と公開の判断を担当します。

## 最初に読む順番

1. [Canva・Drive最新版同期](canva-drive-sync-2026-12-03.md)：今回の実装範囲・素材対応・検証。
10. [キャラクター改名の反映](character-name-sync.md)：PR #6開始時の改名指示の記録。
2. [章間余白の微調整](chapter-spacing.md)：PR #5で完了した工程の記録。
3. [作品を主役にする表示改善](artwork-presentation.md)：PR #4で完了した工程の記録。
4. [実装キュー](implementation-queue.md)：章本文の実装記録・素材対応・残件。
5. [主仕様書](amemori-implementation-brief.md)：原稿の対応、技術構成、共通方針。
6. [目次構成](navigation-proposal.md)・[目次下の外部リンク](navigation-links.md)：実装済みのナビゲーション。
7. [Canva監査](source/canva-audit.md)・[原文記録](source/canva-original-text.md)：必要な箇所の照合。
8. [原稿の確認台帳](content-decisions.md)・[画像受領表](asset-intake.csv)：未決事項と素材の対応。
9. [Slack指示案](amemori-lr-slack-draft.md)：第1段階の開始指示の記録。今回の着手条件にはしません。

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

ユーザーの最新指示が最優先です。現在の最新版同期はcanva-drive-sync-2026-12-03.md、素材状況は実装キューと受領表を基準にします。本READMEと主仕様書は共通方針・原稿の参照に使います。リポジトリにAGENTS.mdはありません。原文の文字列はCanvaとsource内の記録を参照し、必要な箇所を照合します。

縦長1ページ、Astroの静的生成、Workers Static Assets、PC左Sticky／SP開閉目次は採用済みです。各章の細かな段組みや画像配置は、後続で素材に合わせて調整します。

素材が未受領の章は見出しとアンカーの骨格に留め、架空の作品や「画像未受領」等の内部向け案内を閲覧者の画面へ出しません。正式フォントが未確認なら利用可能な近い書体で進め、差分を報告します。全素材・正式フォント・独自ドメインの確定を待つ必要はありません。

速度を優先し、チェックサム検証や資料全体の再監査を着手・提出条件にしません。今回の検証はbuild後のpreview、390px／1280pxのスクリーンショット、320pxの横はみ出し、目次リンクとキーボード操作を中心にします。現在のscriptsにないcheckや新しいテスト環境の導入は必須にしません。

## 画像受領表の更新

司令官はDriveフォルダへ元のファイル名のまま段階的に支給できます。ZIPやページ番号のフォルダ分けも任意で利用できます。表の区分は受領後に統合・分割し、実ファイル名・寸法・透過・alt・切り抜きの情報は実画像を見てから埋めます。未受領は対応表で管理します。

原稿の155種類のmediaIdには装飾や再利用が含まれます。この数を提出ファイル数にしないでください。

## 完了範囲と後続作業

表紙・目次・8章の本文・目次下の外部リンクに加え、作品を主役にする表示改善（PR #4）までmainへ反映済みです。現在は章間の余白だけを微調整します。画像モーダルは別の後続PRで試作するため、今回実装しません。未受領のLINE・DiscordやSEO確認も今回の着手条件にしません。

sourceやresearchの参照資料は公開用distへコピーするものではありません。実装担当が参照する資料として扱ってください。

