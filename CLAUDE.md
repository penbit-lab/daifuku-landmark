# daihuku-landmark.com リニューアル

## プロジェクト概要
既存サイト(https://daihuku-landmark.com/)のリニューアル。
Next.js(SSR/SSG)+ Cloudflare Workers(Web・API双方)構成で構築する。

**現在の状態**: ローカル開発中。クライアントの正式承認が出るまで、Web(Worker)・API(Worker)
ともに**本番デプロイは行わない**方針([[project_deploy_hold]]参照)。GitHubには
リポジトリ(`penbit-lab/daifuku-landmark`)としてpush済み。

**表記・ドメインについて**: 今後、プロジェクトの表記は**`daifuku-landmark`に統一**する
(2026-08-06にユーザーから指示)。新サイトの本番ドメインも**`daifuku-landmark.com`あたりを
予定**している(2026-08-06時点、正式決定ではない)。ただし以下は実体が変わっていない/
変更が明言されていないため、コード上はそのまま`daihuku-landmark`表記を使う必要がある:
- microCMSの実際のAPIサブドメイン: `https://daihuku-landmark.microcms.io/...`
  (管理画面の表示名だけ`daifuku-landmark`に変更済みで、サブドメイン自体は未変更)
- 既存(旧)サイトのドメイン: `https://daihuku-landmark.com/`
- 新ドメインが正式決定したら、`apps/web/src/app/layout.tsx`のSITE_URL、
  `sitemap.ts`・`robots.ts`の`SITE_URL`を更新すること。

## リポジトリ構成
単一サイト・小規模開発のため、web(フロント)とapi(API)、いずれもCloudflare Workerとして
**モノレポ(1リポジトリ)**で管理する。pnpm workspacesでワークスペース分割している。

```
daihuku-landmark/
├── apps/
│   ├── web/                ← Next.js (App Router、@opennextjs/cloudflareでWorker化)
│   │   ├── wrangler.jsonc  ← Worker設定(name: daihuku-web、assetsバインディング等)
│   │   ├── open-next.config.ts
│   │   ├── public/staff/   ← スタッフ紹介用画像(snabi.jpから転記)
│   │   └── src/
│   │       ├── app/
│   │       │   ├── page.tsx              ← トップページ(全セクションを並べる)
│   │       │   ├── contact/page.tsx      ← お問い合わせページ
│   │       │   ├── thanks/page.tsx       ← フォーム送信後のサンクスページ
│   │       │   ├── news/page.tsx         ← お知らせ一覧ページ
│   │       │   ├── sitemap.ts / robots.ts
│   │       │   └── opengraph-image.tsx   ← 動的OGP画像生成(next/og)
│   │       └── components/
│   │           ├── sections/             ← ページ内の各セクション(1セクション1ファイル)
│   │           ├── LayeredText.tsx       ← 袋文字風レイヤードテキスト
│   │           ├── PopDots.tsx           ← Hero背景の水玉アニメーション
│   │           ├── FadeIn.tsx            ← スクロール連動フェードイン
│   │           └── FloatingContactButton.tsx
│   └── api/                ← Worker (daihuku-api)
│       ├── .dev.vars       ← ローカル開発用のmicroCMS APIキー(gitignore済み)
│       ├── .dev.vars.example
│       └── src/
│           └── index.ts    ← Workerエントリポイント(fetchハンドラ)。microCMSから商品・お知らせを取得
├── packages/
│   └── shared-types/       ← 商品・microCMS等の型定義を共有
├── package.json             ← pnpm workspaces
└── CLAUDE.md
```

web/apiともにCloudflareへのデプロイはディレクトリ単位で完結するため、
モノレポでも各アプリは独立してビルド・デプロイできる(それぞれ別のWorkerとしてデプロイされる)。

## 技術スタック・アーキテクチャ

### フロントエンド: Cloudflare Worker(`daihuku-web`、未デプロイ)
- Next.js 16(App Router)を `@opennextjs/cloudflare` アダプタでビルドし、単一のWorker
  としてデプロイする想定(2026-08-07、`@cloudflare/next-on-pages`によるPages向け構成
  から移行。移行の背景は[[project_workers_migration]]参照)
- 画像最適化(`next/image`)はCloudflare Imagesの追加課金・設定を避けるため
  `next.config.ts`で`images.unoptimized: true`にしている。最適化が必要になれば
  `wrangler.jsonc`に`images`バインディングを追加する形で対応可能
- Tailwind CSS v4、フォントは`Zen Maru Gothic`
- トップページは通常のスクロール(`scroll-snap`は不採用)。Heroのみ`min-h-dvh`で
  ファーストビューいっぱいに表示し、以降のセクションは`py-24`程度の余白で縦に並ぶ

### バックエンド: Cloudflare Worker(`daihuku-api`、未デプロイ)
- Next.js側からfetchで内部API的に呼び出す想定
- 現状のエンドポイント:
  - `GET /booth/products` → 商品一覧(microCMSの`products` APIを読むだけ)
  - `GET /news` → お知らせ・コラム一覧(microCMSの`news` APIを読むだけ、詳細は後述)
  - `GET /x/timeline` → 未実装のスタブ(常に空配列)
  - `POST /contact` → 未実装のスタブ(常に`{ok:true}`を返すだけ、メール送信は未実装。Resend連携方針は
    [メール送信(Resend)](#メール送信resend連携方針)を参照)

### 商品データはmicroCMSで管理する(スクレイピング方式から移行)
**重要な設計変更**: 当初はBOOTH・tTrinity・BASEの3ショップをスクレイピングし、
GitHub Actions経由でCloudflare KVに書き込む方式だった。しかしBOOTH・Akamaiの
ボット対策やtTrinityのGitHub Actions IPブロックなど各ショップ側の制約に
継続的に振り回されるため、**運用をやめてmicroCMSでの手動商品登録に切り替えた**。
スクレイピング関連コード(`booth.ts` / `ttrinity.ts` / `base.ts` / `diversify.ts` /
`booth-mock.ts` / `sync-products.ts` / `.github/workflows/sync-products.yml`)は削除済み。

```
[microCMS: daihuku-landmark]  ← 商品(products)・お知らせ/コラム(news)を手動登録
       │ GET /api/v1/{products,news} (X-MICROCMS-API-KEY ヘッダー)
       ▼
[Worker: daihuku-api]
  ├─ /booth/products  → microCMSから取得しBoothProduct[]へ整形して返す
  ├─ /news            → microCMSから取得しNewsArticle[]へ整形して返す
  ├─ /x/timeline      → 未実装
  └─ /contact         → 未実装(メール送信は今後Resendと連携予定)
       │ fetch(内部API呼び出し)
       ▼
[Next.js on Worker(daihuku-web)]  ← フロント(SSR)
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

microCMSの`news`(お知らせ・コラム) APIスキーマ:

| フィールドID | 表示名 | 種類 | 備考 |
|---|---|---|---|
| title | タイトル | テキストフィールド | 必須 |
| image | 画像 | 画像 | 任意 |
| author | 著者 | セレクトフィールド | スタッフ名から選択(下記スタッフ一覧を参照) |
| type | 種別 | セレクトフィールド | `お知らせ` / `コラム`、必須 |
| content | 本文 | テキストエリア | 任意 |

> **注意**: microCMSのセレクトフィールドは単一選択でも配列(`string[]`)で返る。
> Worker側(`toNewsArticle`)で`[0]`を取り出してフロントには単一の文字列として渡している。
> 新しくセレクトフィールドを追加する際はこの点を忘れないこと。

フロント(`NewsList.tsx`)ではシンプルな一行表示(サムネイル画像・種別バッジ・タイトル・
日付/著者)にしている。

### スタッフ情報
トップページの「スタッフ紹介」セクション(`Staff.tsx`)と`layout.tsx`の構造化データ
(`employee`)は、[snabi.jp掲載の同事業所ページ](https://snabi.jp/facility/28813)の
「スタッフの声」から実データ(名前・役職・コメント・画像)を取得して転記したもの。
画像は`public/staff/`にダウンロードして自前配信している(外部ホットリンクなし)。
スタッフの追加・変更があった場合はsnabi.jp側の情報と揃えるか、クライアントに確認すること。

### データストア
- **microCMS** (表示名は`daifuku-landmark`だが、**管理画面のサブドメイン/API呼び出し先は
  変更前の`daihuku-landmark`のまま**。`https://daihuku-landmark.microcms.io/api/v1/...`
  で変わらずアクセスできる。紛らわしいので要注意):
  - `products` API: 商品管理
  - `news` API: お知らせ・コラム管理(上記参照)
  - APIキーはWorkerの環境変数 `MICROCMS_API_KEY`(シークレット)として設定。
    ローカル開発では `apps/api/.dev.vars` に記載(gitignore済み、`.dev.vars.example`参照)。
    本番デプロイ時は `wrangler secret put MICROCMS_API_KEY` で設定する
- Cloudflare KVは商品データ用途では使用しなくなった(旧`daihuku-cache`は未使用、削除は未実施)

### メール送信(Resend)連携方針
問い合わせフォーム(`POST /contact`)からのメール送信は[Resend](https://resend.com)を
使う予定。設計上の注意点:

- **アカウント作成はエージェントが代行できない**(認証情報を扱う操作のため)。
  クライアント/開発者自身がGmailアドレスでResendに登録し、APIキーを発行する必要がある。
- **送信元(From)を任意のGmailアドレスにすることはできない**。Resendはドメイン単位で
  DNS認証(SPF/DKIM)を行う仕組みのため、`gmail.com`のような他社ドメインは検証できない。
  独自ドメイン(`daihuku-landmark.com`)を認証するまでは、送信元はResendが用意する
  サンドボックス用アドレス`onboarding@resend.dev`に固定される。
- **ドメイン未認証(サンドボックス)状態では、送信先もResendアカウント登録に使った
  メールアドレス宛にしか送れない**。本番で任意の宛先(利用者・クライアント)に送るには
  ドメイン認証(DNSレコード追加)が必須。デプロイ保留方針と合わせて、認証は
  本番デプロイ承認のタイミングでまとめて行うのが手戻りが少ない。
- クライアントのGmail宛に通知を届けたい場合は「宛先(To)」または返信先
  (`Reply-To`ヘッダー)にそのGmailアドレスを設定すればよい(送信元をGmailに
  偽装する必要はないし、できない)。
- ローカルの`wrangler dev`から直接Resend APIを呼び出せるため、**本番デプロイなしで
  動作確認が可能**(`RESEND_API_KEY`を`.dev.vars`に追記するだけ)。
- Resendにもチーム招待機能(Owner/Member程度のシンプルな権限)があり、動作確認が
  済んだ後にクライアントを招待する形で権限移譲できる。

**代替候補: Cloudflare Email Sending**(2026-08-07時点、未採用・検討中)
- Web/APIともにCloudflare Worker構成に統一したため、Cloudflare純正の
  [Email Sending](https://developers.cloudflare.com/email-service/)(`send_email`
  バインディング、`env.EMAIL.send()`)も選択肢になりうる。APIキー不要・追加課金なしで
  Workerと相性が良い
- ただし**Resendと違いサンドボックス相当の仕組みがなく、`wrangler email sending enable
  <domain>`によるドメイン認証を先に済ませない限り一切送信できない**(テスト目的でも
  不可)。現状は独自ドメイン未確定・本番デプロイ保留中([[project_deploy_hold]])のため、
  今すぐ乗り換えるとローカル動作確認すらできなくなる
- 結論: ドメインが正式決定し本番デプロイ承認のタイミングでDNS認証を行う際に、
  Resendのまま独自ドメインを認証するか、Cloudflare Email Sendingに乗り換えるかを
  改めて比較検討する。それまでは現行のResend実装([[project_workers_migration]]の
  `POST /contact`実装)を維持する

## 実装状況

### ✅ 実装済み
- モノレポ雛形(pnpm workspaces、Next.js・Worker・shared-types)
- トップページの全セクション(Hero / Service / About / Staff / Activities / Voice /
  Media / 商品カルーセル / お知らせ・コラム / Flow / Q&A / Access / Contact / Company)
- レスポンシブヘッダー(デスクトップ:メニューバー+CTAボタン、モバイル:ハンバーガー)、
  スクロール後に出現するフローティングお問い合わせボタン
- Heroのビジュアル(Zen Maru Gothicフォント + 3層アウトラインの袋文字表現
  `LayeredText`、グラデーションアニメーション、パステル水玉の背景アニメーション`PopDots`、
  キャラクター画像を左下に余白なく最大表示するレスポンシブ計算)
- 各セクションのスクロール連動フェードインアニメーション(`FadeIn`)
- 問い合わせフォーム(`/contact`ページ、`ContactForm.tsx`)、送信成功時は`/thanks`へ遷移。
  送信先WorkerはスタブでResend連携は未実装
- 商品カルーセルのUI(全幅表示、自動横スクロール、画像表示)
- microCMSでの商品管理(`products` API)。Workerがこれを読んで商品一覧を返す
- microCMSでのお知らせ・コラム管理(`news` API)。Workerの`/news`が整形して返し、
  トップページに一行リスト表示
- スタッフ紹介セクション、構造化データ(JSON-LD `LocalBusiness`/`employee`)
- SEO対策一式(`layout.tsx`のmetadata、`sitemap.ts`、`robots.ts`、
  動的OGP画像`opengraph-image.tsx`、旧サイトからのfavicon移植)
- Googleマップ埋め込み・駅からの道案内動画(YouTube Shorts)を含むAccessセクション

### 🚧 未実装
- microCMSへの商品データ移行(現状0件登録、実運用にはクライアントによる登録作業が必要)
- X投稿取得・表示
- メール送信(Resend連携、Turnstile導入。方針は上記「メール送信(Resend)連携方針」を参照。
  クライアントによるResendアカウント作成・APIキー発行待ち)
- Web(Worker)・API(Worker)の本番デプロイ(クライアント承認待ち)

## 備考
- 既存サイトの内容・デザインの詳細は別途ヒアリング・確認が必要
- KVのキー設計は「shop:products」「x:timeline」のようにサービス単位でプレフィックスを揃える
- セットアップ手順・開発コマンドは [README.md](./README.md) を参照
