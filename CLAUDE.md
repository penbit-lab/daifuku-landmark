# daihuku-landmark.com リニューアル

## プロジェクト概要
既存サイト(https://daihuku-landmark.com/)のリニューアル。
Next.js(SSR/SSG)+ Cloudflare Pages + Cloudflare Workers(API)構成で構築する。

**現在の状態**: ローカル開発中。クライアントの正式承認が出るまで、Web(Pages)・API(Worker)
ともに**本番デプロイは行わない**方針([[project_deploy_hold]]参照)。GitHubには
Privateリポジトリ(`hikakibolg-tech/daihuku-landmark`)としてpush済み。

## リポジトリ構成
単一サイト・小規模開発のため、Pages(フロント)とWorker(API)は**モノレポ(1リポジトリ)**で管理する。
pnpm workspacesでワークスペース分割している。

```
daihuku-landmark/
├── apps/
│   ├── web/                ← Next.js (Cloudflare Pages想定、App Router)
│   └── api/                ← Worker (daihuku-api)
│       ├── src/
│       │   ├── booth.ts    ← BOOTHショップのHTML解析
│       │   ├── ttrinity.ts ← tTrinityショップのHTML解析
│       │   ├── base.ts     ← BASEショップのHTML解析
│       │   ├── diversify.ts← 商品の多様化(2段階ラウンドロビン)
│       │   ├── booth-mock.ts ← KV未同期時のフォールバックデータ
│       │   └── index.ts    ← Workerエントリポイント(fetchハンドラ)
│       └── scripts/
│           └── sync-products.ts ← 3ショップをcurl経由で取得しKVへ書き込む(GitHub Actions用)
├── packages/
│   └── shared-types/       ← 商品・microCMS等の型定義を共有
├── .github/workflows/
│   └── sync-products.yml   ← 商品データの定期同期ワークフロー
├── package.json             ← pnpm workspaces
└── CLAUDE.md
```

Pages/WorkersともにCloudflareへのデプロイはディレクトリ単位で完結するため、
モノレポでも各アプリは独立してビルド・デプロイできる。

## 技術スタック・アーキテクチャ

### フロントエンド: Cloudflare Pages(未デプロイ)
- Next.js 16(App Router)を `@cloudflare/next-on-pages` アダプタでデプロイ想定
  (Cloudflareは`@opennextjs/cloudflare`への移行を推奨しているため、実デプロイ前に再検討の余地あり)
- Tailwind CSS v4、フォントは`Zen Maru Gothic`
- トップページは`scroll-snap`でセクションごとにフルスクリーン切り替え

### バックエンド: Cloudflare Worker(`daihuku-api`、未デプロイ)
- Next.js側からfetchで内部API的に呼び出す想定
- 現状のエンドポイント:
  - `GET /booth/products` → 商品一覧(KVを読むだけ、未同期時はモックにフォールバック)
  - `GET /x/timeline` → 未実装のスタブ(常に空配列)
  - `POST /contact` → 未実装のスタブ(常に`{ok:true}`を返すだけ、メール送信は未実装)

### 商品データ取得はWorkerのCronではなくGitHub Actionsで行う
**重要な設計変更**: 当初はWorkerのCron Triggerで商品取得する想定だったが、
BOOTH・tTrinityなど各ショップのCloudflare/Akamaiボット対策により、
**Worker自身のfetch(workerd/undiciのTLSフィンガープリント)は403でブロックされる**
ことが判明した(`wrangler dev --remote`で本番相当環境でも確認済み)。
一方、`curl`経由のfetchは(TLSフィンガープリントが異なるため)通過できる。
WorkerはOSプロセスを起動できないためcurlを使えず、この方式はWorker単体では実現不可能。

そのため商品データ取得は **GitHub Actions**(`.github/workflows/sync-products.yml`)
に移管した:

```
GitHub Actions (schedule: 1日2回 + 手動実行)
  └─ apps/api/scripts/sync-products.ts
       ├─ curlサブプロセス経由で各ショップのHTMLを取得
       │    - BOOTH: https://happy-art-store.booth.pm/ (HTML内 data-item属性のJSON解析)
       │    - tTrinity: https://www.ttrinity.jp/shop/happy-art-store/ (DOM直接解析)
       │    - BASE: https://daifukumark.base.shop/ (DOM直接解析)
       ├─ diversify()でショップ単位→カテゴリ単位の2段階ラウンドロビン選出
       └─ wrangler kv key put で Cloudflare KV (daihuku-cache) へ書き込み

[Next.js on Pages]  ← フロント(SSR)
       │ fetch(内部API呼び出し)
       ▼
[Worker: daihuku-api]
  ├─ /booth/products  → KV読み取りのみ(未同期時はモックにフォールバック)
  ├─ /x/timeline      → 未実装
  └─ /contact         → 未実装(メール送信は今後Resend等と連携予定)
       │
       ▼
[Cloudflare KV: daihuku-cache]  ← GitHub Actionsが直接書き込む
[microCMS]  ← お知らせ管理(未着手)
```

**既知の制約**: tTrinityはGitHub ActionsのIPレンジ自体がブロックされており(403)、
現状BOOTH・BASEの2ショップのみ正常に同期できている([[project_ttrinity_blocked]]参照)。

### データストア
- **Cloudflare KV** (`daihuku-cache`, binding名`CACHE`): キー`shop:products`に
  診断・多様化済みの商品一覧(JSON配列)を格納。GitHub Actionsが書き込み、Workerは読むだけ
- **microCMS**: お知らせ機能。未着手

## 実装状況

### ✅ 実装済み
- モノレポ雛形(pnpm workspaces、Next.js・Worker・shared-types)
- トップページのセクション骨格(Hero / BOOTH商品カルーセル / お知らせ / X投稿)、
  scroll-snapによるフルスクリーン切り替え
- レスポンシブヘッダー(デスクトップ:メニューバー、モバイル:ハンバーガー)
- Heroのビジュアル(Zen Maru Gothicフォント + 袋文字表現、旧サイトのテイストを再現)
- 問い合わせフォームUI(`/contact`ページ、送信先Workerはスタブ)
- 商品データ取得(BOOTH・tTrinity・BASE 3ショップのスクレイピング、多様化ロジック)
- GitHub Actionsによる定期同期 + Cloudflare KVへの書き込み(BOOTH・BASEは稼働確認済み)
- 商品カルーセルのUI(全幅表示、自動横スクロール、画像表示)

### 🚧 未実装
- X投稿取得・表示
- microCMS連携(お知らせ機能)
- メール送信(Resend等との連携、Turnstile導入)
- tTrinityのGitHub Actions IPブロック回避
- Web(Pages)・API(Worker)の本番デプロイ(クライアント承認待ち)

## 備考
- 既存サイトの内容・デザインの詳細は別途ヒアリング・確認が必要
- KVのキー設計は「shop:products」「x:timeline」のようにサービス単位でプレフィックスを揃える
- セットアップ手順・開発コマンドは [README.md](./README.md) を参照
