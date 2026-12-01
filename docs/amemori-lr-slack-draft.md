# LRへの任務開始指示 — 表紙・共通レイアウト

更新日：2026-12-01（日本時間）  
用途：Slack #amemori-portfolio でLRへ送る開始指示。実際の送信・応答記録は同チャンネルを参照する。

## 開始指示

LR、司令官の指示により、あめもりポートフォリオのPhase 1を開始してください。

**目的と現在地**

Canvaの作品・文章・雰囲気を保ちながら、スマホでも読みやすい静的サイトを作る。今回は開発スピード優先。Astroの初期化、ローカルbuild・preview、GitHub mainからCloudflare Workersへの自動公開は確認済み。既存構成を使って制作へ進む。

**作業場所と読む順番**

- リポジトリ：https://github.com/Leon20200809/amemori-portfolio
- 作業ブランチ：`feat/cover-navigation`。参謀が更新した資料を含むこのブランチとDraft PRを引き継ぎ、実装コミットを追加する。
- このブランチの `docs/README.md` → `docs/amemori-implementation-brief.md` → `docs/navigation-proposal.md` の順に読む。navigation-proposalはファイル名を維持しているが、内容は採用済み仕様。
- 原文の照合元：`docs/source/canva-original-text.md`、`docs/source/canva-audit.md`。原稿の未決事項は `docs/content-decisions.md`。
- Canva：https://www.canva.com/design/DAHTLUGiWfc/y8tjfcESQrlc_QxMB-5p3w/edit
- 表紙素材：https://drive.google.com/file/d/1o0KOvaBh15S8j5FZpbbADN2xPy5CfQZa/view
- 素材フォルダ：https://drive.google.com/drive/folders/1bEgawsvR54VWO3TCKXqJsVKPv8cRXzU0

表紙の「表紙.png」はDrive上の存在と共有権限を確認済み。リポジトリへは未取込なので、取得・配置後に受領表のP01-Aを更新する。取得できない場合は該当URLとエラーを報告し、共通レイアウト・目次の作成を先に進める。

**今回の範囲**

1. 表紙：支給の夕景と人物の絵を使い、原文の「あめもり」「Illustration」「Portfolio」を白いHTML文字で重ねる。作品の縦横比と人物を保つ。
2. 共通レイアウトと追従目次：PCは本文左、スマホは表紙後から上部の開閉式。表紙に重ねず、p02の目次を本文に重複させない。
3. 10章の原稿どおりの見出し・アンカーを用意する。章IDは主仕様書に合わせる。各章の本文・作品詳細は後続の任務とする。
4. Astroの静的生成と通常のCSSを基本にする。正式なフォント名が不明なら使える近似書体で進め、差分を報告する。

初回からABOUT ME・絵本・キャラクター紹介の本文を完成させる必要はない。架空の作品・文章や、訪問者向け画面への「画像未受領」等の内部メモは追加しない。

**確認と完了報告**

- `npm run build` とビルド後の `npm run preview`。
- 390px・1280pxで表紙と目次のスクリーンショット。320pxで横はみ出しを確認。
- 全10章への移動、SP目次の開閉・選択後の閉鎖、見出しがバーに隠れないこと、キーボード操作・フォーカス。
- Draft PRへ変更内容、実施した確認、スクリーンショット、未確認事項・必要な判断を記載。このSlack投稿のスレッドでPRリンクとともに報告する。

現時点のpackage.jsonにcheckスクリプトはない。新しい検査基盤や設計書のハッシュ検証を着手条件にしない。既存のAstro・Node条件・lockfile・Wrangler設定を使い、初期化や公開設定を作り直さない。

mainへのマージと本番反映は司令官の確認後。まずこの投稿のスレッドで着手を返し、Phase 1の実装を進めてください。

## 後続の任務

表紙・共通レイアウト・目次を司令官が確認した後、受領済み素材に合わせて各章の本文と作品を展開する。次段階の着手範囲はその時点で指示し、全章実装を今回の完了条件に含めない。

