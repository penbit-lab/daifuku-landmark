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
│       ├── .dev.vars       ← ローカル開発用のmicroCMS APIキー(gitignore済み)
│       ├── .dev.vars.example
│       └── src/
│           └── index.ts    ← Workerエントリポイント(fetchハンドラ)。microCMSから商品を取得
├── packages/
│   └── shared-types/       ← 商品・microCMS等の型定義を共有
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
  - `GET /booth/products` → 商品一覧(microCMSの`products` APIを読むだけ)
  - `GET /x/timeline` → 未実装のスタブ(常に空配列)
  - `POST /contact` → 未実装のスタブ(常に`{ok:true}`を返すだけ、メール送信は未実装)

### 商品データはmicroCMSで管理する(スクレイピング方式から移行)
**重要な設計変更**: 当初はBOOTH・tTrinity・BASEの3ショップをスクレイピングし、
GitHub Actions経由でCloudflare KVに書き込む方式だった。しかしBOOTH・Akamaiの
ボット対策やtTrinityのGitHub Actions IPブロックなど各ショップ側の制約に
継続的に振り回されるため、**運用をやめてmicroCMSでの手動商品登録に切り替えた**。
スクレイピング関連コード(`booth.ts` / `ttrinity.ts` / `base.ts` / `diversify.ts` /
`booth-mock.ts` / `sync-products.ts` / `.github/workflows/sync-products.yml`)は削除済み。

```
[microCMS: daihuku-landmark]  ← 商品を手動登録(API名「商品」, エンドポイント products)
       │ GET /api/v1/products (X-MICROCMS-API-KEY ヘッダー)
       ▼
[Worker: daihuku-api]
  ├─ /booth/products  → microCMSから取得しBoothProduct[]へ整形して返す
  ├─ /x/timeline      → 未実装
  └─ /contact         → 未実装(メール送信は今後Resend等と連携予定)
       │ fetch(内部API呼び出し)
       ▼
[Next.js on Pages]  ← フロント(SSR)
```

microCMSの`products` APIスキーマ:

| フィールドID | 表示名 | 種類 | 備考 |
|---|---|---|---|
| title | 商品名 | テキストフィールド | 必須 |
| image | 商品画像 | 画像 | |
| price | 価格 | テキストフィールド | `¥1,000`のような表記可 |
| category | カテゴリ | テキストフィールド | |
| shop | ショップ | セレクトフィールド | `booth` / `ttrinity` / `base` |
| url | 購入リンク | テキストフィールド | |

### データストア
- **microCMS** (`daihuku-landmark`サービス): 商品管理(`products` API)。お知らせ機能は未着手
  - APIキーはWorkerの環境変数 `MICROCMS_API_KEY`(シークレット)として設定。
    ローカル開発では `apps/api/.dev.vars` に記載(gitignore済み、`.dev.vars.example`参照)。
    本番デプロイ時は `wrangler secret put MICROCMS_API_KEY` で設定する
- Cloudflare KVは商品データ用途では使用しなくなった(旧`daihuku-cache`は未使用、削除は未実施)

## 実装状況

### ✅ 実装済み
- モノレポ雛形(pnpm workspaces、Next.js・Worker・shared-types)
- トップページのセクション骨格(Hero / BOOTH商品カルーセル / お知らせ / X投稿)、
  scroll-snapによるフルスクリーン切り替え
- レスポンシブヘッダー(デスクトップ:メニューバー、モバイル:ハンバーガー)
- Heroのビジュアル(Zen Maru Gothicフォント + 袋文字表現、旧サイトのテイストを再現)
- 問い合わせフォームUI(`/contact`ページ、送信先Workerはスタブ)
- 商品カルーセルのUI(全幅表示、自動横スクロール、画像表示)
- microCMSでの商品管理(`daihuku-landmark`サービス、`products` API)。Workerがこれを読んで商品一覧を返す

### 🚧 未実装
- microCMSへの商品データ移行(現状0件登録、実運用にはクライアントによる登録作業が必要)
- X投稿取得・表示
- microCMS連携(お知らせ機能)
- メール送信(Resend等との連携、Turnstile導入)
- Web(Pages)・API(Worker)の本番デプロイ(クライアント承認待ち)

## 備考
- 既存サイトの内容・デザインの詳細は別途ヒアリング・確認が必要
- KVのキー設計は「shop:products」「x:timeline」のようにサービス単位でプレフィックスを揃える
- セットアップ手順・開発コマンドは [README.md](./README.md) を参照
