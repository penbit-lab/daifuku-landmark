# daihuku-landmark.com

daihuku-landmark.com リニューアルプロジェクト。プロジェクトの背景・アーキテクチャは
[CLAUDE.md](./CLAUDE.md) を参照してください。

pnpm workspacesによるモノレポ構成:

- `apps/web` — Next.js(フロントエンド、`@opennextjs/cloudflare`でCloudflare Workerとしてデプロイ)
- `apps/api` — Cloudflare Worker(バックエンドAPI)
- `packages/shared-types` — フロント/バックエンド共有の型定義

## 必要な環境

- Node.js 22系
- pnpm 11系(`packageManager`フィールドで固定。未インストールの場合は `corepack enable` か
  `npm install -g pnpm` などで導入してください)
- Cloudflareアカウント(Workerのローカル検証・デプロイに必要。`wrangler login`で認証)
- microCMSアカウント(商品データの管理に使用。後述)

## セットアップ

```bash
git clone https://github.com/penbit-lab/daifuku-landmark.git
cd daifuku-landmark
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

`apps/api` はmicroCMSのAPIキーが必要です。`apps/api/.dev.vars.example` を
`apps/api/.dev.vars` にコピーし、APIキーを設定してください(取得方法は
[商品データの管理(microCMS)](#商品データの管理microcms) を参照)。

```bash
cp apps/api/.dev.vars.example apps/api/.dev.vars
```

```
MICROCMS_API_KEY=<microCMSのAPIキー>
```

## 開発サーバーの起動

フロントエンド(Next.js)とバックエンド(Worker)は別々に起動します。2つのターミナルで
それぞれ実行してください。

```bash
# ターミナル1: Next.js dev server (http://localhost:3000)
pnpm --filter web dev

# ターミナル2: Worker dev server (http://localhost:8787)
pnpm --filter api dev
```

`apps/api` はリクエストのたびにmicroCMSの `products` APIを直接fetchします(KVなどの
キャッシュ層は挟んでいません)。`.dev.vars` が未設定/APIキーが無効な場合は
`/booth/products` が空配列(`{"products":[]}`)を返します。

## ビルド

```bash
# Next.jsの本番ビルド(型チェック含む)
pnpm --filter web build

# Cloudflare Worker向けビルド(@opennextjs/cloudflare、.open-next/ に出力)
pnpm --filter web run cf:build

# ビルド成果物をwrangler devでローカルプレビュー(本番相当のWorkerランタイム)
pnpm --filter web run cf:preview

# Workerの型チェック
pnpm --filter api exec tsc --noEmit
```

`apps/web`は`@opennextjs/cloudflare`により単一のCloudflare Worker(`daihuku-web`)として
ビルド・デプロイする(旧`@cloudflare/next-on-pages`によるPages向けビルドから移行済み、
2026-08-07)。画像最適化(`next/image`)はCloudflare Imagesの追加課金・設定を避けるため
`next.config.ts`で`images.unoptimized: true`にしている。将来的に最適化が必要になった場合は
`wrangler.jsonc`に`images`バインディングを追加する形で対応できる。

## 商品データの管理(microCMS)

商品情報(BOOTH / tTrinity / BASEの取り扱い品)は、各ショップのスクレイピングではなく
**microCMSでの手動登録**で管理しています(経緯は [CLAUDE.md](./CLAUDE.md) 参照)。

- 管理画面: https://daihuku-landmark.microcms.io
- サービスID: `daihuku-landmark`
- ログイン: Googleアカウント(`penbitlab@gmail.com`)でサインイン

### 商品を登録する

1. 上記管理画面にログインし、左メニューの「商品」を開く
2. 右上の「追加」から新規コンテンツを作成し、以下のフィールドを入力する

   | フィールド | 内容 | 必須 |
   |---|---|---|
   | 商品名(title) | 商品タイトル | ✅ |
   | 商品画像(image) | サムネイル画像をアップロード | |
   | 価格(price) | `¥1,000` のような表記でそのまま入力 | |
   | カテゴリ(category) | 例: 缶バッジ、Tシャツ、クリアファイル 等 | |
   | ショップ(shop) | `booth` / `ttrinity` / `base` から選択 | |
   | 購入リンク(url) | 商品ページのURL | |

3. 右上の公開ボタンで公開すると、Worker(`/booth/products`)経由でサイトの商品カルーセルに反映される
   (Next.js側は1時間キャッシュ(ISR)しているため、即時反映されない場合があります)

### APIキーの確認・再発行

Worker(`apps/api`)がmicroCMSを読むために `MICROCMS_API_KEY` を使用します。

1. 管理画面の左メニュー「権限管理」→「APIキー」を開く
2. `default` キーを選択し、目のアイコンでキーを表示・コピーする
3. ローカル開発では `apps/api/.dev.vars` の `MICROCMS_API_KEY` に設定する
   (`.dev.vars` はgitignore対象。他の開発者は各自 `.dev.vars.example` からコピーして設定する)
4. 本番デプロイ時は `wrangler secret put MICROCMS_API_KEY`(`apps/api`ディレクトリで実行)で設定する

## デプロイについて

**クライアントの正式承認が出るまで、Web(Pages)・API(Worker)ともに本番デプロイは
行いません。** `wrangler deploy` / `wrangler pages deploy`、および本番用の
`wrangler secret put MICROCMS_API_KEY` は承認後に実施します。
