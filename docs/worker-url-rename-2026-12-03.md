# Cloudflare Worker名・公開URL変更 — LRローカルPC操作実験

作成日：2026-12-03（日本時間）  
状態：**指示書のみ／ローカル実装待ち**  
作業先：`chore/rename-worker-amemory` → Draft PR（このブランチへ実装push）  
起点：`main@57036a3`（PR #6マージ済み）  
対象リポジトリ：`Leon20200809/amemori-portfolio`  
実行PC：`room1-4`（司令官がアクセスを許可した環境）

## 今回の目的は2つ

1. 公開先を `https://amemori-portfolio.kindlyhearted666.workers.dev/` から **`https://amemory.kindlyhearted666.workers.dev/`** に変更するため、Worker名の設定を準備する。
2. **LazyRavenが司令官のローカルPC `room1-4` 上にある既存プロジェクトを直接操作し、編集・検証・コミット・pushできるか**を試す。軍師はブランチ・指示書・Draft PRだけを作成し、実装ファイルは編集しない。

## 実装場所と許可範囲

- ローカル作業フォルダ：`~/projects/amemori-portfolio`（実際の作業ディレクトリを確認）。
- **唯一の機能設定の変更対象：ルートの `wrangler.jsonc`**。
- `name` の文字列のみ `"amemori-portfolio"` → `"amemory"` に置換。その他の `compatibility_date`、`assets.directory`、設定・依存パッケージ・ビルドスクリプト・コンテンツ・ドメイン・GitHubリポ名は変更しない。
- この指示書やPR本文は軍師が作成済みなので、LR側の追加資料は原則不要。報告はPR本文とSlackで十分。

## ローカル操作の順番

1. **本当に `room1-4` にアクセスできるか**確認。ローカルのプロジェクトパス、`git status -sb`、現在のブランチを読み取り、Slackで実際の取得結果を短く報告する。接続がない場合は**「直接操作できず」と明示して停止**。GitHub APIによる代替実装では実験成功としない。
2. ローカルに未コミット変更・untrackedファイルがある場合は**保持し、独断で消去・stash・reset・cleanしない**。作業を妨げる場合は状態を報告して安全に停止。ユーザーの未整理差分を壊さない。
3. `git fetch origin` でリモートの最新を確認し、このPR用のリモートブランチ `origin/chore/rename-worker-amemory` を安全にチェックアウト。最新mainが起点であることを確認。mainへの直接コミット・直接pushは禁止。
4. `wrangler.jsonc`の**name 1行だけ**をローカルで編集。変更前後を`git diff -- wrangler.jsonc`で表示して、差分が1行だけであることを確認。
5. `git diff --check`、`npm run build`を実行して結果を確認（必要な依存関係がすでにある環境を前提。追加ツールの大規模導入はしない）。**`npm run deploy`、`npx wrangler deploy`、Cloudflare管理画面の操作は禁止**。ビルド成功は新公開URLの稼働証明ではない。
6. `wrangler.jsonc`だけをステージして `chore: Worker名をamemoryへ変更` に類するコミットを作成し、**この作業ブランチにだけ通常push**。PRが更新されることを確認し、PR本文を「ローカル実装完了／Cloudflare切替待ち」にする。
7. Slackへ「**結果／変更／検証／残件**」とcommit SHAを報告。実際に`room1-4`で操作した証拠として、実行したパス・ブランチ・`git status`・ビルド結果を添える（秘密情報は出さない）。操作失敗なら原因を記し、無理な回避をしない。

## Cloudflare実際の変更は司令官が決裁・実行

**このDraft PRはまだマージしない。** 司令官がPRの差分（`wrangler.jsonc`のname 1行）を確認し、準備が整ったところで次を一連の操作として行う。

1. Cloudflareダッシュボードの**既存Worker `amemori-portfolio`そのもの**を`amemory`へ改名する。アカウント全体の `kindlyhearted666` サブドメインを変更しない。新しいWorkerを別途作らない。
2. 続けて司令官がこのPRをGitHub Webからマージ。Cloudflare Workers Buildsが最新mainを取り込み、新しいWorker名とリポジトリ側`name`が一致した状態で自動ビルド・デプロイされることを確認する。**ダッシュボードだけ先に変更して長時間放置しない**。
3. 新URL `https://amemory.kindlyhearted666.workers.dev/` の表示・主要画像・ファビコン・目次・リンク・HTTP応答を確認。旧URLは**自動転送されると仮定しない**。Cloudflareのビルドログに名称不一致エラーが出た場合はマージ状態・Worker名・Builds Git連携を再点検。
4. 正常公開を確認したらGitHubの作業ブランチを削除。ローカル側も安全にmainを更新し、マージ済みブランチだけを削除する。次の独立任務へ。

## 合格基準

- **ローカル操作の実験**：LRが`room1-4`を実際に操作し、対象の設定1行を編集・検証・コミット・pushできた。
- **公開URL変更**：司令官が既存Workerを改名・PRをマージ後、Cloudflareの最新ビルドが成功し、新URLの実物が正しく配信されている。
- **変更管理**：既存PR #6の公開内容を維持、変更は1設定に限定、ダッシュボードの最終操作とmainのマージは司令官の担当。

Cloudflare公式：
- <https://developers.cloudflare.com/workers/ci-cd/builds/troubleshoot/>（Worker名の一致要件）
- <https://developers.cloudflare.com/workers/configuration/routing/workers-dev/>（Worker改名後のworkers.dev URL）
- <https://developers.cloudflare.com/workers/ci-cd/builds/automatic-prs/>（不一致時の自動PR）
