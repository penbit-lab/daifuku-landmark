# daihuku-landmark.com リニューアル

## プロジェクト概要
既存サイト(https://daihuku-landmark.com/)のリニューアル。
Next.js(SSR/SSG)+ Cloudflare Workers(Web・API双方)構成で構築する。

**現在の状態**: 2026-08-09に検証目的で`Landmark.daihuku.0003@gmail.com's Account`へ
Web(`daihuku-web`)・API(`daihuku-api`)ともに初回デプロイ済み。ただし
**Cloudflare Accessで`penbitlab@gmail.com`・`landmark.daihuku.0003@gmail.com`の
2アドレスのみに閲覧制限**しており、一般公開はしていない(詳細は
[本番デプロイ・アクセス制限の構成](#本番デプロイアクセス制限の構成2026-08-09) を参照)。
一般公開(Accessの解除)はクライアントの正式承認後に行うこと。GitHubには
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
    `Landmark.daihuku.0003@gmail.com's Account`の`daihuku-api`本番Workerには
    2026-08-09に`wrangler secret put MICROCMS_API_KEY`で設定済み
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
- Web(Worker)・API(Worker)の**一般公開**(現状はCloudflare Accessで2アドレスのみに
  限定した検証公開。Access解除はクライアント承認後)

## 本番デプロイ・アクセス制限の構成(2026-08-09)

### デプロイ先アカウント
本番Workerは開発機のCloudflareアカウントではなく、クライアント側の
**`Landmark.daihuku.0003@gmail.com's Account`**(Account ID:
`5e22a4e8655b3f67b41b47a06efbbf74`)にデプロイしている。`penbitlab@gmail.com`が
このアカウントに招待されており、`wrangler login`後は`penbitlab@gmail.com`で
複数アカウント(Hikakibolg's / Landmark's / Penbitlab's)にアクセスできる状態になる。
コマンド実行時は必ず `CLOUDFLARE_ACCOUNT_ID=5e22a4e8655b3f67b41b47a06efbbf74` を
明示すること(未指定だと対話的にアカウント選択を求められ、非対話環境では失敗する)。

デプロイ済みURL(いずれも`*.workers.dev`。カスタムドメインは2026-08-09時点で未設定):
- Web: `https://daihuku-web.landmark-daihuku-0003.workers.dev`
- API: `https://daihuku-api.landmark-daihuku-0003.workers.dev`

### Cloudflare Access(Zero Trust)による閲覧制限
一般公開前の検証段階のため、`daihuku-web`・`daihuku-api`とも**Cloudflare Access**で
`penbitlab@gmail.com` / `landmark.daihuku.0003@gmail.com` の2アドレスのみ許可している。
未認証・未許可のアクセスはワンタイムPIN認証画面にリダイレクトされ、サイト本体には
到達できない。

- 設定はZero Trustダッシュボード(`https://one.dash.cloudflare.com/`、対象アカウントは
  Landmark側)の **Access controls → Applications / Policies** で確認・変更できる。
  UIは今後名称が変わる可能性があるため、見当たらない場合は左メニュー全体を確認すること
  (2026-08-09時点、旧「Access」という単独メニューは廃止され
  「Team & Resources」「Access controls」に再編されている)。
- `daihuku-web`は本番URLに加えて、Cloudflare Workersが自動生成する
  バージョン別プレビューURL(`*-daihuku-web.landmark-daihuku-0003.workers.dev`、
  デフォルトで公開状態になる)も別途Access保護されている。本番URLだけ保護しても
  プレビューURL経由で回避できてしまうため、今後Access設定を見直す際はこちらも
  忘れずに対応すること。
- Access解除(一般公開)する場合は、該当するAccess ApplicationをZero Trust
  ダッシュボードから削除するか、Policyの`decision`を調整する。

### `web` → `api` のサーバー間通信は Service Binding 経由(重要な実装上の制約)
`apps/web/src/lib/api.ts`は`daihuku-api`を呼ぶ際、素の`fetch("https://daihuku-api...")`
ではなく **Cloudflare Service Binding**(`wrangler.jsonc`の`services`に定義した
`env.API`)経由で呼び出している。

```ts
const { env } = getCloudflareContext();
const res = await env.API.fetch(`${API_BASE_URL}${path}`);
```

**理由**: `daihuku-api`をCloudflare Accessで保護した状態で、`daihuku-web`(Worker)から
通常の`fetch()`で`https://daihuku-api.landmark-daihuku-0003.workers.dev/...`を呼ぶと、
外部からの`curl`では成功するにもかかわらず、Worker内部からの呼び出しだけ
**`error code: 1003`(Direct IP Access Not Allowed)で403拒否される**という
Cloudflare側の既知の制限に当たる。Access Service Token(`CF-Access-Client-Id` /
`CF-Access-Client-Secret`ヘッダー)を付与しても同様に拒否される。

Service Bindingを使うとWorker間通信がCloudflareの内部ルーティングを経由し、
Access(zone/DNS層の保護)を経由しないため、この問題が発生せず、かつ
`daihuku-api`自体はブラウザ・外部からのアクセスに対しては引き続きAccessで
保護された状態を維持できる。**今後`daihuku-api`向けのfetch処理を書き換える際は、
素のfetchに戻すとこの403エラーが再発するので注意すること。**

このためService Binding導入後は、`daihuku-api`をAccessで保護する目的だけであれば
Service Token(Service Auth)は不要になり、作成していたものは削除済み
(2026-08-09)。もし将来、外部ツール・CIなどから直接`daihuku-api`を叩く必要が
出た場合は、Zero Trustダッシュボードの **Team & Resources → Service credentials**
から新規にService Tokenを発行し、Access Applicationのpolicyに
`decision: non_identity` + `include: [{service_token: {...}}]`で追加すればよい
(Cloudflare API: `POST /accounts/{account_id}/access/service_tokens` で発行し、
対象Access Applicationの`POST .../policies`でpolicyを追加する)。

### Workerランタイムで`process.env`からシークレットを読むには互換性フラグが必要
`apps/web/wrangler.jsonc`の`compatibility_flags`に**`nodejs_compat_populate_process_env`**
を含めている。これが無いと、`wrangler secret put`で設定したシークレットが
Workerランタイムの`process.env`に反映されず、`process.env.XXX`が`undefined`になる
(このプロジェクトでは現在Service Bindingに切り替えたため実害はないが、今後
Worker側の環境変数を`process.env`経由で読む実装を追加する場合は必須)。

### `getCloudflareContext()`の型(`CloudflareEnv`)と`wrangler types`の食い違い
`wrangler types`で生成される`worker-configuration.d.ts`は`interface Env` /
`namespace Cloudflare { interface Env }`を定義するが、`@opennextjs/cloudflare`の
`getCloudflareContext()`はグローバルの**`CloudflareEnv`**インターフェースを見に行く
(名前が異なる)。そのままだとバインディング(`env.API`など)が型エラーになるため、
`apps/web/src/cloudflare-env.d.ts`で以下のブリッジを追加している。

```ts
declare global {
  interface CloudflareEnv extends Env {}
}
export {};
```

`wrangler.jsonc`のバインディングを追加・変更したら、`wrangler types`を再実行して
`worker-configuration.d.ts`を更新すること(この`cloudflare-env.d.ts`は変更不要)。

### Windows環境でのビルドに関する既知の問題(WSL必須)
`apps/web`のビルド(`opennextjs-cloudflare build`)は、Windows上で直接実行すると
以下の問題で失敗する。**本番ビルド・デプロイは素のWindows環境ではなくWSL
(Ubuntu)上で行うこと。**

1. **シンボリックリンク作成のEPERM**: ビルド過程でnode_modulesのシンボリックリンクを
   作成しようとして`EPERM: operation not permitted, symlink`で失敗する。
   Windowsの「開発者モード」を有効化(`ms-settings:developers`)すれば回避できる
   場合もあるが、それでも下記2の問題が残るため根本的にはWSLでのビルドを推奨。
2. **`Dynamic require of "/.next/server/middleware-manifest.json" is not supported`**:
   開発者モードでシンボリックリンク問題を解消しても、Windows上でビルドした成果物は
   デプロイ後に実行時エラーになる。`@opennextjs/cloudflare`は公式にWindows非対応を
   警告しており(ビルド時ログに`OpenNext is not fully compatible with Windows`と
   表示される)、ビルド時に絶対パスが埋め込まれるなどの問題があるため。

WSL側のセットアップ手順の要点(詳細はREADME.mdも参照):
- `wsl --install`でUbuntuを導入(要管理者権限・再起動の場合あり)
- WSL内にNode.js(Windows側と揃えたバージョン)・git・pnpmを別途インストールする
  (`/mnt/c/...`経由でWindows側のnode/npmを参照すると、workerdなどネイティブ
  バイナリのプラットフォーム不一致でエラーになるため)
- このリポジトリは**プライベートリポジトリ**なので、WSL内で`git clone`しようとすると
  認証情報が無く固まる(job control起因で"stopped"状態のまま進まないように見える)。
  GitHub認証をWSL側に用意するのが手間な場合は、Windows側で`git pull`済みの
  ワーキングツリーを`node_modules`・`.next`・`.open-next`・`.wrangler`・`.git`を
  除外して`rsync`等でWSL側のネイティブファイルシステム(`~/work/`配下等、
  `/mnt/c/...`ではない場所)にコピーし、WSL側で`pnpm install`をやり直す方が速い
  (`/mnt/c`経由のファイルI/Oは9Pプロトコル越しで非常に遅く、特に
  `node_modules`を丸ごとコピーすると数百MBで長時間かかる)

### `wrangler`コマンドの非対話認証
`wrangler secret put` / `wrangler deploy`などをこのようなエージェント経由の
非対話シェルで実行すると、`wrangler login`でOAuthログイン済みであっても
`In a non-interactive environment, it's necessary to set a CLOUDFLARE_API_TOKEN
environment variable`のエラーになることがある(標準入力をパイプ/リダイレクトして
シークレット値を渡す場合など)。この場合は`CLOUDFLARE_API_TOKEN`環境変数に
Cloudflare APIトークン(Workers Scripts編集権限が必要)を明示的に指定して実行する。

## 備考
- 既存サイトの内容・デザインの詳細は別途ヒアリング・確認が必要
- KVのキー設計は「shop:products」「x:timeline」のようにサービス単位でプレフィックスを揃える
- セットアップ手順・開発コマンドは [README.md](./README.md) を参照
