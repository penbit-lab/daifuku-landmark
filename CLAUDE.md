# daihuku-landmark.com リニューアル

## プロジェクト概要
既存サイト(https://daihuku-landmark.com/)のリニューアル。
Next.js(SSR/SSG)+ Cloudflare Pages + Cloudflare Workers(API/Cron分離)構成で構築する。

## リポジトリ構成
単一サイト・小規模開発のため、Pages(フロント)とWorker(API)は**モノレポ(1リポジトリ)**で管理する。
型定義(BOOTH商品・microCMSレスポンス等)をフロント/バックエンドで共有でき、
開発・デプロイの整合性も取りやすいため。pnpm workspaces等でワークスペース分割する。

```
daihuku-landmark/
├── apps/
│   ├── web/          ← Next.js (Cloudflare Pages)
│   └── api/           ← Worker (daihuku-api)
├── packages/
│   └── shared-types/  ← BOOTH商品・microCMS等の型定義を共有
├── package.json        ← npm/pnpm workspaces
└── CLAUDE.md
```

Pages/WorkersともにCloudflareへのデプロイはディレクトリ単位で完結するため、
モノレポでも各アプリは独立してビルド・デプロイできる。

## 技術スタック・アーキテクチャ

### フロントエンド: Cloudflare Pages
- Next.js(SSR/SSG)を `@cloudflare/next-on-pages` アダプタでデプロイ
- ページ表示・ルーティング・SSGビルドはPages側が担当

### バックエンド: 独立したCloudflare Worker(1つ)
- BOOTH商品fetch、X投稿fetch・キャッシュ、メール送信処理などをここに集約
- Next.js側からはfetchまたはService Bindingsで内部API的に呼び出す
- Cron Triggersが必要な処理(BOOTH商品の定期取得)はこのWorkerでのみ実装可能(Pages Functionsは非対応のため)

```
[Next.js on Pages]  ← フロント(SSR/SSG)
       │ fetch(内部API呼び出し)
       ▼
[Worker: daihuku-api]
  ├─ /booth/products  → BOOTH商品fetch(KVキャッシュ経由)
  ├─ /x/timeline      → X投稿fetch(KVキャッシュ経由)
  ├─ /contact         → メール送信(Resend等と連携)
  └─ Cron Trigger      → BOOTH商品・X投稿の定期更新
       │
       ▼
[Cloudflare KV]  ← キャッシュ層
[microCMS]        ← お知らせ管理(Webhook連携)
```

### データストア
- **Cloudflare KV**: BOOTH商品キャッシュ、X投稿キャッシュなど軽量データ
- **microCMS**: お知らせ機能。更新時はWebhookでPages側のDeploy Hookをキックし、SSGを再生成する(ISRも検討可)

## 実装する機能

### 1. BOOTH商品の自動取得・多様化ピックアップ
- 対象ショップ: https://happy-art-store.booth.pm/
- 自社ショップの商品情報を取得するスクレイピング/RSSパースは、BOOTHガイドライン改定(2026年1月27日施行)により「常識的な範囲」であれば許容されている。以下を厳守する:
  - サーバーへの過度な負荷をかけない(Cron実行頻度は1日1〜数回程度に抑える、取得結果はKVにキャッシュして使い回す)
  - ログイン必須の非公開情報(購入履歴等)には触れず、公開商品ページ・RSSの情報のみ取得する
- 取得項目: id, title, image, price, tags/category, URL
- **多様化ロジック**: 単純な新着順・ランダムだと似たテイストの商品ばかり並ぶため、タグ/カテゴリでグループ化してラウンドロビン方式で選出する
- フロント表示は横スクロールカルーセル(Embla CarouselまたはCSS Scroll Snap)

### 2. X投稿の表示
- 対象アカウントの投稿を定期fetchしてKVにキャッシュ、フロントで表示

### 3. お知らせ機能(microCMS)
- microCMSで記事管理
- 更新時はWebhookでPages側のDeploy Hookをキックしてビルドを更新

### 4. メール送信フォーム
- 問い合わせフォームの送信処理はWorker側の `/contact` エンドポイントで実装
- メール送信はResend等の外部サービスと連携
- スパム対策としてTurnstileの導入を検討

## 進め方
1. Next.jsプロジェクトの初期セットアップ(Pages対応構成)
2. Worker(daihuku-api)のセットアップ、BOOTH商品取得・多様化ロジックの実装
3. X投稿取得機能の実装
4. microCMS連携(お知らせ機能)
5. メール送信フォームの実装
6. フロント側のUI実装(既存サイトの内容を踏襲しつつリニューアル)

## 備考
- 既存サイトの内容・デザインの詳細は別途ヒアリング・確認が必要
- KVのキー設計は「booth:products」「x:timeline」のようにサービス単位でプレフィックスを揃える
