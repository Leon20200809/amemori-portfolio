# 章本文の実装記録・素材対応・残件

更新日：2026-12-01（日本時間）  
完了工程：`feat/chapter-content`／[PR #2](https://github.com/Leon20200809/amemori-portfolio/pull/2)、`main@77270b2`へマージ済み

**現在の作業は[作品を主役にする表示改善](artwork-presentation.md)を優先する。** 本書は章本文の初回実装と素材照合の記録。旧工程の作業ブランチ・順番・配置指定は今回の表示改善を制限しない。原画・原文・章順は引き継ぐ。

## 章本文ブランチへの切替と照合結果

- 表紙・ナビはPR #3で `main@90d39e5` へ、章本文8章と目次下の3リンクはPR #2で `main@77270b2` へマージ済み。旧PR #1はクローズ。次は `feat/artwork-presentation` で表示を改善する。
- Cloudflare Workersはmainのみ自動ビルドの運用。作業ブランチへの通常pushを進め、再確認待ちで止めない。次のmainへのマージ・公開は司令官の確認後。
- p09の案内板は、p07フォルダの `IMG_0376.PNG` が原稿の同場面と一致。p07とp09で再利用する。p09の学校新聞は引き続き未照合。
- 各章の採用素材と残件は [受領表](asset-intake.csv) を参照。以下の章別指示・Drive在庫は着手時点の記録。

## 1. 章本文の初回実装順（完了工程の記録）

1. **p03／01. ABOUT ME**：照合済み9点と原文を使い、本文まで実装する。
2. **p06／04. 季節の挨拶テンプレート素材**：照合済み5点と原文を実装する。
3. **p09／07. ゲームイラスト**：照合済み3点と原文を先行実装する。原稿にある残り2場面は内部残件として記録する。

作業順とページ上の掲載順は別。掲載は既存の01〜10を維持する。上の3章を実装したら、p04 → p07 → p08 → p10 → p11を目安に、届いた原画を原稿と照合し、対応が確認できたまとまりから続行する。全画像が揃うまで止めず、別作品への差し替えや掲載内容の選別が必要な部分だけ参謀へ共有する。

この工程はPR #2で完了した。次の表示改善は新しい作業ブランチと指示書に従う。未受領・未照合の素材対応は本書と受領表を参照する。

## 2. 現在地・担当・素材の正本

- p03・p04・p06・p07・p08・p09・p10・p11の照合済み部分をPR #2でmainへ反映済み。LINE・Discordは見出しとアンカーを維持。ゲームの学校新聞など、残りの対応は受領表に記録。
- **素材の正本は、作成者が[受け渡しDrive](https://drive.google.com/drive/folders/1bEgawsvR54VWO3TCKXqJsVKPv8cRXzU0)へ置いた原画。実装素材はここから取得する。** 司令官がCanva書き出し画像一式を破棄済みと確認したため、Muse報告の取得済み50点は過去の取得記録として扱い、現在の素材在庫に数えない。Canvaは原文と配置の参照元に使い、破棄済みの書き出し画像を実装用に取り直さない。
- 原文と配置の参照：[Canva原稿](https://www.canva.com/design/DAHTLUGiWfc/y8tjfcESQrlc_QxMB-5p3w/edit)、[原文記録](source/canva-original-text.md)、[Canva監査](source/canva-audit.md)。原文中の既知の確認候補は[content-decisions.md](content-decisions.md)へ集約してある。
- Museは素材の到着監視と第三者レビュー、参謀は素材照合と指示整理、LRは実装と検証、司令官は見た目と公開の判断を担当する。Museの到着監視は稼働済みのため、重複する監視は追加しない。

以下は今回のDrive直下確認結果。12フォルダ・画像59ファイルでMuse報告と一致した。**ファイル数とCanvaの掲載枠数は同じとは限らない。件数差だけで不足・完了と判定しない。**

| フォルダ | ファイル数 | 今回の判断 |
| --- | ---: | --- |
| [page01_表紙](https://drive.google.com/drive/folders/1qKoUqhARgDA2T1YeaFv4wJmjVpI5fVlE) | 1 | 表紙は実装済み |
| [page02_目次](https://drive.google.com/drive/folders/16JMOlbEgMqTAI6eyQtw-6bFQP7MJ8goR) | 0 | 画像不要。目次はPC左／SP開閉ナビに統合済み |
| [page03_01.ABOUT ME](https://drive.google.com/drive/folders/1mmCg4LLJLG0rg07nwTrlKFYAdmPc6z8P) | 9 | 9点すべて原稿と目視照合済み。最初に実装 |
| [page04_02.絵本~旅する浅草屋台~](https://drive.google.com/drive/folders/1AexDoTaQ2yv4xIJnTlyl_9pf8jhGiDEX) | 4 | 4点到着。まとまりごとに照合して順次実装 |
| [page05_03.LINEスタンプ・絵文字](https://drive.google.com/drive/folders/10ZNwRnQb1HCKTIzE2f7LdSexFBW3pWAn) | 0 | 未到着。現在は見出しとアンカーを維持 |
| [page06_04.季節の挨拶テンプレート素材](https://drive.google.com/drive/folders/1rkvAyl3M1MbfRlTO88lrLFAhCzFnTXKc) | 5 | 5点すべて原稿と目視照合済み。p03の次に実装 |
| [page07_05.キャラクターデザイン](https://drive.google.com/drive/folders/1zpdEkQBo6gnEc9gNp1_3XENAoQZpVHFy) | 7 | 7点到着。企画・キャラクター単位で照合して順次実装 |
| [page08_06.地域の魅力を伝えるイラスト提案](https://drive.google.com/drive/folders/1JsSyt3HF_WJIH0zSJluJpllogmqeM46y) | 6 | 6点到着。作品と説明の対応を照合して順次実装 |
| [page09_07.ゲームイラスト](https://drive.google.com/drive/folders/19Z9TRmDv7dF5Wk7GQ5EkUDvnO9V10FTk) | 4 | 4点中3点を原稿と照合。3点＋本文を先行実装 |
| [page10_08.イラスト素材](https://drive.google.com/drive/folders/1Jl3qYMFih6TlWGp_SOcOP3UzydK5O_pS) | 19 | 19点到着。4カテゴリー単位で照合して順次実装 |
| [page11_09.SNS用イラスト](https://drive.google.com/drive/folders/1FqonWDitKJ8p3epVPvIfbAVTiMtvJnmi) | 4 | 4点到着。投稿・用途のまとまりを照合して順次実装 |
| [page12_10.Discord絵文字無料配布](https://drive.google.com/drive/folders/1QCgv_A1r4wouqDAPnEEvjBml94d8aKBw) | 0 | 未到着。既存の配布先・利用条件は原稿を参照 |

## 3. p03 ABOUT ME：9点の対応

`About.astro`等の章専用コンポーネントを作り、既存の`about`見出しへ本文を統合する。原文の参照範囲は3-01〜3-06。

読み順は、自己紹介・Instagram表記 → 作品のまとまり → 「イラストについて」→「制作できること」。制作できることの5項目を欠かさない。PCは元原稿のコラージュの大小・まとまりを参照し、スマホでは読める単位に組み直す。単純な同寸9枚グリッドを再現の前提にしない。

| Canva内の対応 | Drive原画 | 寸法（px） |
| --- | --- | --- |
| 上段左：地図を持つ少年 | [IMG_0183.PNG](https://drive.google.com/file/d/1pGkqSODHxXsZD8ZOuxk-FvAAF5WbVL7B/view) | 2048 × 1536 |
| 上段中央：飲み物を持つ兄弟 | [IMG_8601.PNG](https://drive.google.com/file/d/1qB0b70pvOG9Y2fLwMTzqpWPVj-TIGVrj/view) | 2480 × 3508 |
| 上段右：青い亀と地域の風景 | [IMG_1012.PNG](https://drive.google.com/file/d/1zMjvGmq3k5VNSi0V3E99VDqoS6omqNEl/view) | 2048 × 2048 |
| 中段左の3人・左：緑の服 | [IMG_9220.PNG](https://drive.google.com/file/d/1k2myhWy5pUjLzuPkSUiUHlNXXzYfaVjG/view) | 2160 × 2160 |
| 中段左の3人・中央：青い服 | [IMG_9209.PNG](https://drive.google.com/file/d/1gXYBQAiUznolwFGBm0Fsihtkbt7AzF4k/view) | 2048 × 2048 |
| 中段左の3人・右：赤茶の服 | [IMG_9129.PNG](https://drive.google.com/file/d/1-8uzpFZ9N_Tf_d186c9fwal7O1R7CzBv/view) | 2048 × 2048 |
| 中段右：ジェットコースターの兄弟 | [ジェットコースターに乗る兄弟.png](https://drive.google.com/file/d/1aabOdjnkyjT8diK7-QhIUT3fDsbRuJfe/view) | 1024 × 1536 |
| 下段左：袋を引くオレンジの服の人物 | [IMG_9212.PNG](https://drive.google.com/file/d/11Id2ldruiM9GtovY4frfcXZ0Piad7S_6/view) | 2048 × 2048 |
| 下段右：スタンプの一覧画像 | [IMG_1935.PNG](https://drive.google.com/file/d/1V02BG0TgqlLQBJNLHJqwAyYZav4sYwc4/view) | 589 × 598 |

原画には透過と大きな余白がある。人物・描画部分を欠かさない表示を優先し、元ファイルを上書きしない。横長の統一枠へ強制的に切り抜かない。スタンプ一覧は1枚の紹介画像として扱い、個別スタンプへの分解は不要。

Instagramは原文表記を保持する。リンク化する場合は、同アカウントの既存原稿内リンクとの一致を確認して使う。

## 4. p06 季節の挨拶：5点の対応

`SeasonalGreetings.astro`等へ分け、見出しIDは`greetings`。原文の参照範囲は6-01〜6-05。制作情報の「2025年～現在」「イラスト／デザイン／テンプレート制作」、本文、4つの特徴をHTMLで保持する。

| 掲載順・Canva内の対応 | Drive原画 | 寸法（px） |
| --- | --- | --- |
| 1. 上段左：冬の挨拶 | [無題857_20261201112526.png](https://drive.google.com/file/d/1iHY2JQ0qE_0WJH4LamE_2HYN-Trslwij/view) | 1181 × 1748 |
| 2. 上段中央：2026年の年賀・写真入り | [無題1131_20261201112318.png](https://drive.google.com/file/d/1ZKvQrmNLcoGi2GHNBTDov8chFudGjN0B/view) | 520 × 769 |
| 3. 上段右：残暑見舞い・写真入り | [無題1203_20261201111924.png](https://drive.google.com/file/d/1sabuKMt7lI9C3qvOcIOCJWeztuWWm8W3/view) | 520 × 769 |
| 4. 下段左：花と兄弟の挨拶 | [無題1007_20261201112505.png](https://drive.google.com/file/d/12ErpCu0qh4lu8rgVNSdZBBmPxPIosVFV/view) | 1181 × 1748 |
| 5. 下段右：水族館の挨拶 | [無題674_20261201112615.png](https://drive.google.com/file/d/1C5a6JPbOfNrl36vxIKGLICl1n_t4OhcS/view) | 1181 × 1748 |

PCは原稿の上段3点・下段2点を参考にし、スマホは原則1列。作品の縦横比を保ち、写真や文字を書き込むための空間も作品の一部として残す。挨拶文字を含む完成デザインは画像に残し、周囲の説明だけをHTMLで組む。原稿下部の淡いグレーの説明パネルを生かす。

写真入り2点は520px幅の原画なので、大きく引き伸ばした見た目を避ける。画像の差し替えを着手条件にしない。原稿にない販売・配布リンクは追加しない。

## 5. p09 ゲーム：初回3場面＋本文の実装記録

**追記：案内板はp07の原画と照合しPR #2へ実装済み。下記の未照合2場面という記述は初回着手時点の記録で、現在の未照合は学校新聞。**

`GameIllustrations.astro`等へ分け、見出しIDは`game`。原文の参照範囲は9-01〜9-05。「オリジナル謎解きゲーム」、共同企画・担当範囲、作品の説明と4つの担当項目をHTMLで保持する。

| Canva内の対応 | Drive原画 | 寸法（px） |
| --- | --- | --- |
| 主場面：金庫を開く少年 | [IMG_1022.PNG](https://drive.google.com/file/d/1PEvr0NLSt24abE3vCQfgHZ5GyZuKAsqP/view) | 2048 × 1536 |
| 小枠・上段左：少年・フクロウ・時計台 | [無題1098_20261014114211.png](https://drive.google.com/file/d/1NMiYMFHeCvT0HGdd07SedLbTtns8Qt2X/view) | 1240 × 1754 |
| 小枠・下段左：フクロウから学校への光 | [IMG_1305.PNG](https://drive.google.com/file/d/1kvbSCyz9-iHLm_5TNLMc2vpPcKcMj43y/view) | 1536 × 1024 |

Canvaの小枠は原画の一部を切り出している。Webでは場面の主要部分を保ち、主場面＋確認済みの2例として自然に配置する。次の2場面は今回の4ファイルに対応する原画が見当たらず、未照合として残す。

- 小枠・上段右：案内板を指す手の接写。
- 小枠・下段右：学校新聞。

到着済みの[IMG_1892.PNG](https://drive.google.com/file/d/1oKbKWjwY20vC938zcBj3XMzX9k7nwH-k/view)（2048 × 1536）は、夜の学校と地図が描かれた別場面。上の2枠の代用品にはしない。受領済み・この章では未使用として記録する。

空の画像枠や「未受領」の案内は閲覧画面に出さない。後から残る場面を原稿順に足せる構成にし、現段階をp09全体の完成とは報告しない。原稿にないプレイ・購入URLは追加しない。

## 6. 実装時に守る既存仕様

- 各章を独立した`.astro`ファイルへ分け、`index.astro`は組み立てを担当する。今回追加する3章から分ければよく、未着手章の空ファイルを先に作る必要はない。
- 章ID・01〜10の順序・目次リンクを維持する。スクロールスパイは`.p-chapter__title[id]`を参照するため、IDを重複させず既存の見出し契約を保つ。
- PC左目次・SP上部の開閉目次を継続。現在章の文字色と強調、`aria-current="location"`、ホバー時の文字色変更、キーボードフォーカスを維持する。
- 背景は現在の白を基本に、原稿にある淡色の説明欄・まとまりを再現する。全体の背景色変更は今回の指示に含めない。
- 原画を取得して既存の画像処理の流れへ載せ、表示用サイズを用意する。数MBの原画を全点そのまま初期表示で読み込ませない。作品の縦横比・透過・線・画像内文字を確認し、下部作品は遅延読み込みを基本にする。同一作品を複数章で使う場合は既存ファイルを再利用できる。
- 取得・採用した素材の対応を[asset-intake.csv](asset-intake.csv)へ更新する。Driveの元ファイル名とリンク、実装先、実画像の寸法等を追える程度でよい。原画の一括リネーム、チェックサム検証、資料全体の再監査は不要。

## 7. 検証・報告・残件

実装した章について`npm run build`後の`npm run preview`を確認する。390px／1280pxで作品と本文を見比べ、320pxで横はみ出しがないか確認する。章が長くなるため、章途中・章境界・目次クリック・直接の章リンクでスクロールスパイが整合することを確認する。既存のキーボード操作も維持する。新しいテスト環境は導入しない。

報告は、実装した章、原画の対応、原文や見た目の差分、実施した検証、画面比較、コミット・PR、次に判断が必要な残件を短くまとめる。確認していない実機は未確認と書く。章ごとの報告後、対応が確認できる次の章へ続行する。

Muse報告ではWeb掲載可否への返答が未記録。最終公開判断で司令官が確認する事項として残し、通常の実装を止める追加承認手順は設けない。p05・p12は原画未到着。p12の既存配布物の再配布・改変は今回の対象外で、原稿の案内先と利用条件を保持する。

参照したMuse報告：`report-for-strategist-2026-12-01.md`（司令官提供）。素材対応は報告の件数だけでなく、今回取得したDrive原画18点とCanva p03・p06・p09の見た目を照合して判断した。
