# 08章・09章「ご依頼・お問い合わせ」リンクを共通コンポーネント化

作成日：2026-12-12（JST）  
状態：LR実装待ち／司令官検収前のDraft PR  
起点：`main@e039abf`（PR #21マージ済）  
作業ブランチ：`refactor/shared-contact-cards`

## 背景・原因（現行コードで確認済み）
- **08章** `src/components/sections/IllustrationAssets.astro`：3件の外部リンクを、Lucideアイコン＋ブランドカラーの白いカードとして章内に直接記述。見た目のCSSもこのコンポーネント末尾に直書き。
- **09章** `src/components/sections/SocialIllustration.astro`：同種3件を通常の箇条書きリンクとして別実装。
- **目次下部** `src/components/ExternalLinks.astro`：コンパクトな目次専用4リンク。別用途なので今回の共通化対象外（PR #24とも独立）。

08章のカードが09章へ適用されないのは、**現状UIが共通コンポーネントではないから**。

## 司令官の指示
「09 SNSセクションにも先の3種リンクがある。こっちも直さないと。コンポーネント化してなかったのかな」

**決裁方針**：08章に完成済みのカードデザインを正本とし、08章と09章の「ご依頼・お問い合わせ」3リンクだけを再利用可能なAstroコンポーネントに統一。制作依頼→素材販売→Instagramの並び、ミント／紫〜ピンク、Lucideアイコン、白い角丸カードと影、右端の「見る ↗」なし、単一カード全体リンクを維持。

## 変更仕様

1. 例：`src/components/ContactLinkCards.astro` を新規作成。**カードUIのHTMLとCSSはここを唯一の正本**とし、08章・09章から共通に呼び出す。名称は現行のコンポーネント命名に合わせて適宜選択。
2. 呼び出し元から3件の項目（`kind`、表示ラベル、URLなど）を渡せるようにし、**共通UIと各章固有データを分離**。重複する構造・スタイルを二重管理しない。依存パッケージや外部CDNは追加せず、既存の `public/icons/lucide/message-square.svg`, `shopping-bag.svg`, `camera.svg` と同梱ライセンスを再利用。
3. **08章の既存画面は視覚的に完全維持**（文字サイズ、角丸、上端アクセント、アイコン、カードの高さ、余白、影、色、順序、hover/focus、右端CTAなし）。共通化によるDOM/CSSの影響に注意してPC/SP Before/Afterで比較。
4. **09章も08章と同じカードUIを採用**する。09章「ご依頼・お問い合わせ」の見出し・前後の案内文・他の作品展示は維持。狭い右カラム・SPでも自然な折り返し、横溢れなし。カード全体クリック可能な単一`<a>`、Tab/Enter対応、44px以上のタップ領域、明確なfocus-visibleを維持。
5. **3リンクの元の表示内容・URL・遷移挙動は各章で維持**する。現在は次の差があるため、自動的に統一して書き換えない。
   - 08 Instagram文言：`Instagram｜作品・制作過程の紹介`、URL末尾に`?jplx=ZmJrNHY2czhvb2F1&utm_source=qr`
   - 09 Instagram文言：`Instagram｜作品・制作の紹介`、URL末尾に`?exln=ZmJrNHY2czhvb2F1&utm_source=qr`
   - その他2件の元URLは共通：制作依頼 `https://coconala.com/users/18892` ／素材販売 `https://coconala.com/contents_market/search?user_id=18892`
   - 08/09とも現在は**同一タブ遷移**。勝手に `target="_blank"` を加えない。
   - 09の現行並びは「制作依頼→Instagram→素材販売」だが、**カード順は司令官採用済みの08章と揃え「制作依頼→素材販売→Instagram」**へ変更してよい。文言・hrefは維持する。
6. **目次下部4リンク (`ExternalLinks.astro`) は触らない**。PR #24は目次のコンパクトなアイコン・色分けの独立改修であり、今回は同一コンポーネント化しない。03章LINE STOREの独立UI、他章、Canva原本、Drive素材も変更禁止。

## 実務上の注意

- `IllustrationAssets.astro` の`.p-illustrations__contact-*` CSSとDOMを移すときは、AstroのスコープCSSと親パネルのCSSが干渉しないか、実出力で確認する。使われなくなるスタイルだけ削除。**08章の採用済デザインを退行させない**。
- 09章の`.p-social__notes ul`など既存の箇条書きスタイルが共通カードに波及しないようにする。
- 共通部品にはリンク先固有の説明文をハードコードせず、Propsや型付き項目からレンダリングする。メンテ性重視、過剰な抽象化は避ける。
- コピーやURLの差は今回発見した事実としてPRに報告する。勝手な正規化はしない。

## 検証と報告

- `git diff --check`、`npm run build`、`npm run preview`。
- **1280／768／390／320px**で08章・09章を比較。08章Before/Afterは一致、09章は08章との統一感・折り返し・タップ領域・フォーカス・外部リンク動作を確認。
- 6リンク（08/09×各3）の表示文言・href・同一タブ遷移、Tab/Enter、10章の目次・章ID・アンカー、他章の表示を回帰確認。
- PC/SPスクリーンショット、変更ファイル、共通化の設計、SHA、検証結果、未確認事項をPR本文とSlackで報告。
- **Draft PRで司令官の目視確認を待つ**。無断マージ／Cloudflare変更／本人要望Google Sheet D列への記入は禁止。

合格ライン：**08章の採用済デザインを一切崩さず、09章も同じカードUIになる。今後の色・余白・アイコン変更は共通部品1か所の修正だけで両章に反映される。**
