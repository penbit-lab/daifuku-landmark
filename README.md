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

**一般公開(Cloudflare Accessの解除)はクライアントの正式承認後に行います。**
2026-08-09時点で、検証目的でクライアント側のCloudflareアカウント
(`Landmark.daihuku.0003@gmail.com's Account`)へWeb・APIともにデプロイ済みですが、
Cloudflare Accessにより閲覧を`penbitlab@gmail.com` /
`landmark.daihuku.0003@gmail.com`の2アドレスに制限しています。技術的な詳細・背景は
[CLAUDE.mdの「本番デプロイ・アクセス制限の構成」](./CLAUDE.md#本番デプロイアクセス制限の構成2026-08-09)
を参照してください。

### デプロイ先アカウント

デプロイ対象アカウント: `Landmark.daihuku.0003@gmail.com's Account`
(Account ID: `5e22a4e8655b3f67b41b47a06efbbf74`)

```bash
wrangler login
# ブラウザでLandmark.daihuku.0003@gmail.comが使えるアカウントにログインする
```

コマンド実行時は毎回`CLOUDFLARE_ACCOUNT_ID`を指定してください(未指定だとアカウント選択の
対話プロンプトが出ます)。

```bash
export CLOUDFLARE_ACCOUNT_ID=5e22a4e8655b3f67b41b47a06efbbf74
```

### API(Worker)のデプロイ

```bash
cd apps/api
wrangler deploy

# 初回・キー更新時はシークレットも設定する
wrangler secret put MICROCMS_API_KEY
```

### Web(Worker)のデプロイ

**Windows環境では直接ビルドできません。WSL(Ubuntu)上でビルド・デプロイしてください**
(`@opennextjs/cloudflare`のWindows非対応によるシンボリックリンクエラー・実行時エラーの
ため。詳細は[CLAUDE.md](./CLAUDE.md#windows環境でのビルドに関する既知の問題wsl必須)参照)。

```bash
# WSL側で(初回のみ): Node.js・pnpm・gitの導入、依存関係インストール
# プライベートリポジトリのためWSL内でのgit cloneは認証が必要になりがちなので、
# Windows側のワーキングツリーをnode_modules等を除いてコピーする方法を推奨
# (詳細はCLAUDE.md参照)

cd apps/web

# 本番用の環境変数を用意する(.env.production、gitignore対象)
cat <<'EOF' > .env.production
NEXT_PUBLIC_API_BASE_URL=https://daihuku-api.landmark-daihuku-0003.workers.dev
EOF

# Cloudflare Worker向けビルド
CLOUDFLARE_ACCOUNT_ID=5e22a4e8655b3f67b41b47a06efbbf74 npx opennextjs-cloudflare build

# デプロイ(非対話環境ではCLOUDFLARE_API_TOKENが必要な場合がある。詳細はCLAUDE.md参照)
npx wrangler deploy
```

### デプロイ後の確認

```bash
curl -I https://daihuku-web.landmark-daihuku-0003.workers.dev
curl -I https://daihuku-api.landmark-daihuku-0003.workers.dev/news
```

Cloudflare Accessで保護されているため、ブラウザ以外(curl等)からは`302`
(未認証)または`403`が返るのが正常です。ブラウザで許可済みのGoogleアカウント
(`penbitlab@gmail.com` または `landmark.daihuku.0003@gmail.com`)でワンタイムPIN認証
すると、実際のサイトが表示されます。

### Cloudflare Accessの許可アドレスを増やす/変更する

Zero Trustダッシュボード(`https://one.dash.cloudflare.com/`、Landmark側アカウントを
選択) → **Access controls → Applications** から対象アプリ
(`daihuku-web - Cloudflare Workers` / `daihuku-api - Cloudflare Workers`)を選び、
ポリシーの許可メールアドレス一覧を編集してください。
