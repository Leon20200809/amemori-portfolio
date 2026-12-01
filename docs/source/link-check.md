# 外部リンクの確認記録

確認日：2026-11-30（日本時間）

Canvaから読み取ったリンク属性と、Webで到達確認できた範囲を区別する。リンクを抽出できたことだけで、ダウンロードや問い合わせが動作するとは判断しない。

| 対象 | 元原稿のURL | 今回確認できたこと | 残る確認 |
| --- | --- | --- | --- |
| ココナラ・制作サービス | https://coconala.com/users/18892 | 公開ページを取得し、「あめもり〜似顔絵イラスト〜」のプロフィールを確認 | 実装したリンクからの遷移。相談の送信等は今回の対象外 |
| ココナラ・素材販売 | https://coconala.com/contents_market/search?user_id=18892 | 「あめもり〜似顔絵イラスト〜」のコンテンツ一覧というページタイトルを確認 | 一覧の本文と通常ブラウザ上の表示は未確認 |
| Instagram（p10） | https://www.instagram.com/yatai.project?jplx=ZmJrNHY2czhvb2F1&utm_source=qr | 原稿の実リンクとして抽出。調査ツールは取得できなかった | 通常ブラウザでの遷移・公式プロフィールURLの照合 |
| Instagram（p11） | https://www.instagram.com/yatai.project?exln=ZmJrNHY2czhvb2F1&utm_source=qr | 同じアカウント名だがクエリ名が異なる。調査ツールは取得できなかった | 上記との統一の要否 |
| Discord絵文字配布 | https://drive.google.com/file/d/1RGtSPTITqOUlRs2PvOLGoDQdf8eI-JCK/view?usp=drivesdk | 原稿のボタンとURL文字列にリンクを確認。調査ツールでは到達評価できなかった | 未ログインでの閲覧・ダウンロード可否、配布物の内容 |
| LINE STORE | URLなし | 原稿には販売先名のみ | リンク化するなら正式な販売URL。表示テキストだけなら追加URLは不要 |

InstagramやGoogle Driveを取得できなかった結果は、この調査方法の制約であり、リンク切れ・公開不可の証拠ではない。確認済みのココナラプロフィールから、原稿にない実績や評価を追加することもしない。

## 実装への反映

- 元リンクの確認履歴を保ち、推測でURLを置き換えない。
- p03のInstagram表記やp11上部の表示URL等、Canvaでリンクがない文字列をWebでリンクにする場合は、確認済みの同一案内先と対応付ける。
- 長いURLを読みやすいリンクラベルにする場合は、表示上の調整として記録し、リンク先は維持する。
- 元の配布ボタンはGoogle Driveの閲覧URLへ移動する。直接ダウンロードを保証する文言や、別の配布ファイルを自動的に作らない。
