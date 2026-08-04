# daihuku-landmark.com

daihuku-landmark.com リニューアルプロジェクト。プロジェクトの背景・アーキテクチャは
[CLAUDE.md](./CLAUDE.md) を参照してください。

pnpm workspacesによるモノレポ構成:

- `apps/web` — Next.js(フロントエンド、Cloudflare Pages想定)
- `apps/api` — Cloudflare Worker(バックエンドAPI)
- `packages/shared-types` — フロント/バックエンド共有の型定義

## 必要な環境

- Node.js 22系
- pnpm 11系(`packageManager`フィールドで固定。未インストールの場合は `corepack enable` か
  `npm install -g pnpm` などで導入してください)
- `curl`(BOOTH等の商品データ同期スクリプトが内部で使用します)
- Cloudflareアカウント(Worker/KVのローカル検証・デプロイに必要。`wrangler login`で認証)

## セットアップ

```bash
git clone https://github.com/hikakibolg-tech/daihuku-landmark.git
cd daihuku-landmark
pnpm install
```

`apps/web/.env.local.example` を `apps/web/.env.local` にコピーし、必要に応じて値を調整してください。

```bash
cp apps/web/.env.local.example apps/web/.env.local
```

```
NEXT_PUBLIC_API_BASE_URL=http://127.0.0.1:8787
```

> **注意**: `localhost` ではなく `127.0.0.1` を指定してください。`wrangler dev` は
> `127.0.0.1` のみでlistenするため、`localhost`だとNode.jsのfetchがIPv6(`::1`)に
> 解決してしまい接続に失敗することがあります。

## 開発サーバーの起動

フロントエンド(Next.js)とバックエンド(Worker)は別々に起動します。2つのターミナルで
それぞれ実行してください。

```bash
# ターミナル1: Next.js dev server (http://localhost:3000)
pnpm --filter web dev

# ターミナル2: Worker dev server (http://localhost:8787)
pnpm --filter api dev
```

`apps/api` の `wrangler dev` はデフォルトでローカルのKVエミュレーション(空)を使うため、
`/booth/products` は自動的にモックデータ(`apps/api/src/booth-mock.ts`)にフォールバックします。

### 実際のCloudflare KVデータをローカルで見たい場合

一時的にCloudflareの実エッジ上でWorkerを動かす `--remote` モードを使うと、本番と同じKVの
中身を確認できます(永続的な公開にはなりません)。

```bash
pnpm --filter api exec wrangler dev --remote
```

## ビルド

```bash
# Next.jsの本番ビルド
pnpm --filter web build

# Cloudflare Pages向けビルド(@cloudflare/next-on-pages)
pnpm --filter web run pages:build

# Workerの型チェック
pnpm --filter api exec tsc --noEmit
```

## 商品データの同期(BOOTH / tTrinity / BASE)

各ショップの商品情報は、Worker自身ではなく **GitHub Actions** が取得して
Cloudflare KVに書き込みます(理由は [CLAUDE.md](./CLAUDE.md) 参照)。

ローカルで同期スクリプトを試す場合:

```bash
pnpm --filter api run sync:products
```

`apps/api/products.json` に取得結果が書き出されます(Git管理外)。KVへの実書き込みは
GitHub Actions側の`wrangler kv key put`ステップでのみ行われます。

GitHub Actions ワークフロー(`.github/workflows/sync-products.yml`)を動かすには、
リポジトリに以下のSecrets/Variablesが必要です。

| 種別 | 名前 | 内容 |
|---|---|---|
| Secret | `CLOUDFLARE_API_TOKEN` | Workers KV編集権限のみのAPIトークン |
| Variable | `CLOUDFLARE_ACCOUNT_ID` | CloudflareアカウントID |
| Variable | `KV_NAMESPACE_ID` | `daihuku-cache` KV NamespaceのID |

```bash
# Secretはトークンの貼り付けが必要なため、必ず自分のターミナルで実行してください
gh secret set CLOUDFLARE_API_TOKEN -R hikakibolg-tech/daihuku-landmark

# Variablesはトークンではないのでそのまま設定可能
gh variable set CLOUDFLARE_ACCOUNT_ID --body "<アカウントID>" -R hikakibolg-tech/daihuku-landmark
gh variable set KV_NAMESPACE_ID --body "<Namespace ID>" -R hikakibolg-tech/daihuku-landmark
```

手動実行して確認する場合:

```bash
gh workflow run sync-products.yml -R hikakibolg-tech/daihuku-landmark
gh run list --workflow=sync-products.yml -R hikakibolg-tech/daihuku-landmark --limit 3
```

## デプロイについて

**クライアントの正式承認が出るまで、Web(Pages)・API(Worker)ともに本番デプロイは
行いません。** KV Namespaceの作成やGitHub Actionsからの書き込みはWeb非公開の状態で
検証可能ですが、`wrangler deploy` / `wrangler pages deploy` は承認後に実施します。
