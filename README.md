# kaze-design-system

[![npm version](https://img.shields.io/npm/v/kaze-design-system)](https://www.npmjs.com/package/kaze-design-system)
[![GitHub](https://img.shields.io/github/license/yuki930/kaze-design-system)](https://github.com/yuki930/kaze-design-system/blob/main/LICENSE)

**Kaze（風）** は、業務アプリやダッシュボードのための React デザインシステムです。白と温かみのあるグレーを基調にした、落ち着いた見た目。数字と日本語を一日中読み続ける画面のために作っています。

- **日本語がきれいに見える**: 英字は DM Sans、数字は Montserrat、かなと漢字は Noto Sans JP で組みます。書体の組み合わせは 3 つから選べます。プロポーショナルかな（palt）を全体にかけて字間を整え、行間はゆったりめにとっています
- **日本語入力でつまずかない**: 変換を確定する Enter では送信されません。全角の「１２３」や「ー」のマイナスも数値として受け取り、ひらがなとカタカナのどちらで検索しても見つかります
- **90 のコンポーネント**: フォーム、テーブル、ダッシュボード、ランディングページまで。折れ線・縦棒・ヒートマップなどのグラフも、外部ライブラリなしの SVG で描きます
- **だれでも使える**: 文字と背景のコントラストは、どのテーマでも WCAG 2.2 AA を満たします。ダイアログ・メニュー・タブはキーボードだけで操作できます
- **テーマと密度を切り替えられる**: ライト / ダーク、温かみのあるグレー / 青みのグレー、ふつう / コンパクト。どれも HTML の属性ひとつで切り替わります
- **素の CSS で動く**: CSS 変数とカスケードレイヤーだけで作っていて、CSS-in-JS は使いません。Tailwind と同じページでも併用できます
- **軽い**: 実行時の依存パッケージはゼロ。ESM なので、使った分だけがバンドルに入ります。React 18 / 19 と TypeScript に対応しています
- **AI にも読める**: [`/llms.txt`](https://kaze-design-system.vercel.app/llms.txt) に、全コンポーネントの API を 1 ファイルでまとめています

## Links

| | |
|---|---|
| **ライブプレビュー（ショーケース）** | https://kaze-design-system.vercel.app |
| **コンポーネントドキュメント** | https://kaze-design-system.vercel.app/docs/components |
| **サンプルページギャラリー** | https://kaze-design-system.vercel.app/gallery |
| **Storybook** | https://kaze-design-system.vercel.app/storybook |
| **npm パッケージ** | https://www.npmjs.com/package/kaze-design-system |
| **GitHub** | https://github.com/yuki930/kaze-design-system |

## Live Examples

実際のアプリケーション/ページ単位のサンプル実装。Vercel にデプロイされています:

### ダッシュボード / 管理画面
- [**分析ダッシュボード**](https://kaze-design-system.vercel.app/dashboard): メトリック、チャート、テーブル組み合わせ
- [**Analytics**](https://kaze-design-system.vercel.app/analytics): KPI 一覧、BarList、Tracker
- [**SaaS Stats**](https://kaze-design-system.vercel.app/saas-stats): SaaS 系ダッシュボード
- [**EC ダッシュボード**](https://kaze-design-system.vercel.app/ec-dashboard): EC 管理画面
- [**設定画面**](https://kaze-design-system.vercel.app/settings): フォーム・FormField 活用例

### ランディング・マーケティング
- [**LP (SaaS)**](https://kaze-design-system.vercel.app/lp): Hero, Features, Pricing, Testimonial, FAQ, CTA
- [**LP 2**](https://kaze-design-system.vercel.app/lp2): 異なる雰囲気の LP
- [**Pricing**](https://kaze-design-system.vercel.app/pricing): 料金プラン
- [**Blog**](https://kaze-design-system.vercel.app/blog): 記事一覧・記事詳細
- [**Jobs**](https://kaze-design-system.vercel.app/jobs): 求人ページ

### アプリケーション
- [**Login**](https://kaze-design-system.vercel.app/login): 認証画面
- [**Todo**](https://kaze-design-system.vercel.app/todo): シンプルな Todo アプリ
- [**Shopping**](https://kaze-design-system.vercel.app/shopping): EC 商品一覧
- [**Article**](https://kaze-design-system.vercel.app/article): 記事ページ
- [**Help**](https://kaze-design-system.vercel.app/help): ヘルプセンター

> **ESM only**: このパッケージは ES Modules だけで配布しています。
> `"type": "module"` が設定された環境、または ESM 対応バンドラー（Vite, Next.js, webpack 5+）で使用してください。

## For AI assistants (Claude / Cursor / ChatGPT)

AI コーディングアシスタントは以下のファイルからライブラリの全コンポーネント API を 1 リクエストで取得できます:

- **Short index**: https://kaze-design-system.vercel.app/llms.txt
- **Full API reference**: https://kaze-design-system.vercel.app/llms-full.txt

`llms-full.txt` には 90 コンポーネントの `Props` / `Usage` / カテゴリが機械可読形式で入っています。Storybook を見なくても、AI が正確なコードを提案できます。[llmstxt.org](https://llmstxt.org) 準拠。

AI に Kaze で画面を作らせるときは、`npx kaze-init` を実行してください。AGENTS.md に Kaze の組み方と文言の規則が書き込まれ、CLAUDE.md と Gemini CLI（`.gemini/settings.json`）からも読み込まれます。新しく始めるなら、Next.js の雛形が使えます。

```bash
npx create-next-app@latest my-app --example "https://github.com/yuki930/kaze-design-system/tree/main/examples/nextjs"
```

画面の文言は[文言ガイド](https://kaze-design-system.vercel.app/docs/writing)に沿って書き、`npx kaze-copy src` で検査できます。`--fix` を付けると、表記の揺れは自動で直ります。

## インストール

```bash
npm install kaze-design-system
```

Peer dependencies: `react@^18 || ^19`, `react-dom@^18 || ^19`。`lucide-react` は任意（`Icon` に lucide のアイコンを渡す場合やサンプルコードで使用。コンポーネント本体は lucide なしで動きます）

### バージョンと互換性

v1.0 からは [Semantic Versioning](https://semver.org/lang/ja/) に従います。prop や型、CSS クラス、トークンの削除・改名は、メジャーバージョンでだけ行います。その前の少なくとも 1 つのマイナーバージョンでは、非推奨（開発中にコンソールへ警告）として残します。0.x から上げるときは [MIGRATION.md](./MIGRATION.md) を見てください。

## CSS の読み込み

### まとめて読み込む（推奨）

```ts
import "kaze-design-system/css/all";
```

`css/all` は tokens / reset / components / utilities を `@layer` 付きでまとめたエントリポイントです。
カスケードレイヤーで詳細度を管理しているので、上書きもかんたんです。

### 個別読み込み

```ts
import "kaze-design-system/css/tokens";
import "kaze-design-system/css/reset";
import "kaze-design-system/css/components";
import "kaze-design-system/css/utilities";
```

### Next.js App Router

`app/layout.tsx` で CSS を import してください。

```tsx
// app/layout.tsx
import "kaze-design-system/css/all";
```

## 基本的な使い方

```tsx
import { Button, Card, CardHeader, CardTitle, CardBody, ThemeProvider } from "kaze-design-system";

function App() {
  return (
    <ThemeProvider defaultTheme="light">
      <Card>
        <CardHeader>
          <CardTitle>ポートフォリオ</CardTitle>
        </CardHeader>
        <CardBody>
          <Button>詳細を見る</Button>
        </CardBody>
      </Card>
    </ThemeProvider>
  );
}
```

## レイヤー構成

kaze は 1 パッケージ・3 レイヤーで構成されています。

- **Foundation**: デザイントークン（カラー・タイポグラフィ・スペーシング）と CSS。両レイヤー共通の土台
- **Application UI**: 管理画面・アプリ向けの 78 コンポーネント。`kaze-design-system` から import
- **Marketing**: LP・キャンペーンページ向けの 12 コンポーネント。`kaze-design-system/marketing` から import

```tsx
// Application UI
import { Table, Sidebar, CommandPalette } from "kaze-design-system";

// Marketing（ルートからの import も引き続き使えます）
import { Hero, PricingGrid, CTABanner } from "kaze-design-system/marketing";
```

## コンポーネント一覧（90 コンポーネント）

### Application UI（78）

| カテゴリ | コンポーネント |
|---|---|
| **フォーム** | Button, FAB, Input, NumberField, Select, Combobox, DatePicker, Checkbox, Radio, Textarea, Switch, FormField, FormSection, NameField, PhoneField, AddressField, Slider, FilterPill, SegmentedControl |
| **データ表示** | Card, Badge, StatusBadge, Table, Metric, Avatar, BarList, Tracker, Watermark |
| **チャート** | BarChart, DonutChart, Sparkline, LineChart, ColumnChart, Heatmap, CategoryBar, ChartLegend |
| **フィードバック** | Alert, Progress, Meter, Skeleton, DataStatus, SaveBar, EmptyState, Spinner, TypingIndicator, Toast |
| **ナビゲーション** | Tabs, Sidebar, TopBar, Link, Breadcrumb, Pagination, Stepper, Disclosure |
| **オーバーレイ** | Dialog, Drawer, Tooltip, Popover, HelpButton, Dropdown, CommandPalette |
| **レイアウト** | AppLayout, Divider, Grid, Stack, Inline, Toolbar, PageHeader, PanelHeader, Search, Logo, Icon, Heading, Text, VisuallyHidden |
| **リスト** | List, DescriptionList, Timeline |

### Marketing（12）

| カテゴリ | コンポーネント |
|---|---|
| **マーケティング** | AnnouncementBar, Navbar, Hero, Section, SplitSection, FeatureGrid, Stats, Pricing, Testimonial, FAQ, CTABanner, LPFooter |

詳細は [kaze-design-system.vercel.app/docs/components](https://kaze-design-system.vercel.app/docs/components) を参照してください。

## チャート

チャートはすべて SVG の手書き実装で、追加の依存はありません（recharts 等は不要）。色は `--chart-*` トークンを使うので、ダークモードとパレット切り替えに自動で追従します。

| コンポーネント | 用途 |
|---|---|
| `LineChart` | 時系列の折れ線 / 面グラフ。複数系列、欠損値、ホバーとキーボードのツールチップ |
| `ColumnChart` | 縦棒グラフ。グループ / 積み上げ、負の値 |
| `BarChart` | 横棒のランキング |
| `DonutChart` | 構成比のドーナツ |
| `CategoryBar` | 構成比を 1 本の帯で。目標線マーカー付き |
| `Heatmap` | 曜日×時間などの行列、日別カレンダー |
| `Sparkline` | 表やカードに埋め込む小さな推移 |
| `ChartLegend` | 系列の表示 / 非表示を切り替える凡例 |
| `SegmentedControl` | 期間（1W / 1M / 1Y）や表示の切り替え |

```tsx
import { LineChart, SegmentedControl } from "kaze-design-system";

<SegmentedControl
  aria-label="期間"
  options={[
    { value: "1m", label: "1M" },
    { value: "3m", label: "3M" },
    { value: "1y", label: "1Y" },
  ]}
  defaultValue="3m"
/>
<LineChart
  aria-label="月別の売上と利用者数"
  index="month"
  data={[
    { month: "4月", sales: 320, users: 210 },
    { month: "5月", sales: 340, users: 230 },
    { month: "6月", sales: 310, users: 245 },
  ]}
  series={[
    { key: "sales", label: "売上（万円）" },
    { key: "users", label: "利用者数（人）" },
  ]}
  curve="monotone"
  area
/>
```

## Hooks

```tsx
import { ThemeProvider, useTheme, useTableSort } from "kaze-design-system";
import { ThemeScript, useFocusTrap, useLegendToggle } from "kaze-design-system/hooks";
```

- `ThemeProvider` / `useTheme`: テーマ（ライト / ダーク）、色、書体、密度の切り替え
- `ThemeScript`: 初回描画前に保存済みのテーマを適用する（下記「テーマ」参照）
- `useTableSort`: `Table` の列ソートの状態を管理する
- `useFocusTrap`: モーダル向けフォーカストラップ
- `useLegendToggle`: Recharts を併用する場合に、凡例のクリックで系列の表示 / 非表示を切り替える（Kaze のチャートでは `ChartLegend` を使います）

## バンドルサイズ

v1.17.0（90 コンポーネント）時点の計測で、全部を読み込むと **JS 80 kB gzip + CSS 34 kB gzip**。JS は個別 import すれば使った分だけが bundle に入ります。

| 区分 | 生サイズ | gzip |
|---|---:|---:|
| JS: 全コンポーネント合計（tree-shake 対象）| 217 kB | **80 kB** |
| JS: 最大 (LineChart) | 13.0 kB | 4.0 kB |
| JS: 中央値 (Card) | 2.2 kB | 594 B |
| JS: 最小 (VisuallyHidden) | 528 B | 299 B |
| CSS: `tokens.css` | 31.9 kB | 7.1 kB |
| CSS: `components.css` | 145 kB | 21.4 kB |
| CSS: `utilities.css` | 20.0 kB | 3.8 kB |
| CSS: `reset.css` | 4.3 kB | 1.4 kB |

`npm run size` でローカルで最新のサイズを計測できます。React / lucide-react 等の peer dependencies は含まれていません。

## デザイントークン

CSS カスタムプロパティベース:

- カラー: `--color-*`（warm zinc パレット）。文字色は `fg` / `fg-muted` / `fg-secondary` / `fg-tertiary` がすべて WCAG AA（4.5:1）を満たし、`fg-decorative` だけが装飾専用
- フォーカス: `--color-focus`（既定は `fg`。全テーマで 3:1 以上の実線リング）
- スペーシング: `--space-*`
- タイポグラフィ: `--font-size-*`, `--font-weight-*`, `--font-sans`（英字 DM Sans、和文 Noto Sans JP）、`--font-numeric`（表示する数字。標準は Montserrat）
- ボーダー: `--radius-*`
- シャドウ: `--shadow-*`
- 密度: `--density-*`（コントロール高さ・行パディング・UI フォントサイズ。下記「密度」参照）
- チャート: `--chart-1` 〜 `--chart-12`、色名つきの `--chart-blue` など

JS から値を参照したい場合は `kaze-design-system/tokens` から import できます。`cssVar` はトークン名を型でチェックします。

```ts
import { cssVar, space } from "kaze-design-system/tokens";

cssVar("color-bg"); // "var(--color-bg)"。存在しない名前は型エラー
```

### トークンの元データ（DTCG）

`tokens.css` は、[Design Tokens Community Group](https://www.designtokens.org/) 形式の JSON から生成しています。JSON はパッケージに入っているので、Figma の変数や他のツールに取り込めます。

| ファイル | 中身 |
|---|---|
| `kaze-design-system/tokens/base.json` | 全トークン（ライト・暖色グレー・標準の密度） |
| `kaze-design-system/tokens/dark.json` | ダークテーマでの上書き |
| `kaze-design-system/tokens/cool.json` / `cool-dark.json` | 霞（`data-palette="cool"`）での上書き |
| `kaze-design-system/tokens/ink.json` / `ink-dark.json` | 墨（`data-palette="ink"`）での上書き |
| `kaze-design-system/tokens/indigo.json` / `indigo-dark.json` | 藍（`data-palette="indigo"`）での上書き |
| `kaze-design-system/tokens/font-neutral.json` / `font-crisp.json` | 書体の組み合わせ（`data-font`）での上書き |
| `kaze-design-system/tokens/compact.json` | コンパクトな密度での上書き |

各ファイルは `primitive`（色の階調・余白・角丸などの素の値）、`semantic`（`color-bg` のような役割）、`component`（密度やレイアウトの寸法）の 3 層に分かれています。トークンを変えるときは JSON を編集して `npm run tokens` を実行します。

## 日本語組版の既定値

`reset.css` と `tokens.css` が、日本語の本文と UI に合わせた既定値を適用します。

- 書体は 3 つの組み合わせから選ぶ。既定の「標準」は英字 DM Sans、数字 Montserrat、和文 Noto Sans JP。`data-font="neutral"`（Inter + Noto Sans JP）と `data-font="crisp"`（IBM Plex Sans JP）がある。書体の読み込みは利用者側で行う（[書体のページ](https://kaze-design-system.vercel.app/docs/fonts)）。Vite などで数字用 Montserrat だけを自己配信する場合は `import "kaze-design-system/css/font-montserrat"` を追加できる
- プロポーショナルかな（palt）を `:root` で全体に適用し、本文の字間は 0.02em（`--letter-spacing-body`）
- 見出しは太さ 600、字間 0.01em。負の字間はかなを潰すので使わない
- 長い文章の行間は 1.85（`--line-height-body`）
- 数値は `tabular-nums`、字間 0、書体は `--font-numeric`

## テーマ（ライト / ダーク）

`data-theme="light"` / `data-theme="dark"` で切り替え。
`ThemeProvider` で自動管理。`prefers-color-scheme` による OS 設定連動にも対応。

色は 4 つから選べます。既定の「砂」（温かみのあるグレー）に加えて、`data-palette="cool"`（霞）、`data-palette="ink"`（墨）、`data-palette="indigo"`（藍）があります。どれもライトとダークの両方と組み合わせられます。

ダークモード利用者の初回描画がライトで一瞬光るのを防ぐには、`<head>` に `ThemeScript` を置きます。React が動く前に保存済みのテーマを `<html>` に適用します。

```tsx
import { ThemeProvider, ThemeScript } from "kaze-design-system/hooks";

<html lang="ja" suppressHydrationWarning>
  <head>
    <ThemeScript defaultTheme="system" />
  </head>
  <body>
    <ThemeProvider defaultTheme="system">{children}</ThemeProvider>
  </body>
</html>
```

## Server Components から使う

ルートの barrel（`kaze-design-system`）は `"use client"` 付きなので、そこから import したコンポーネントはすべてクライアント境界に入ります。state を持たない静的コンポーネント（Card や Badge、Table など）を Server Component のまま使いたい場合は、個別のサブパスから import してください。

```tsx
import { Card, CardHeader, CardTitle } from "kaze-design-system/components/Card";
import { Badge } from "kaze-design-system/components/Badge";
```

state を持つコンポーネント（Dialog、Dropdown、Tabs など）は個別ファイルの先頭に `"use client"` が付いているので、同じ書き方で問題なく動きます。

## 密度（Density）

`data-density="compact"` を祖先要素（`<html>` やパネル単位）に付けると、表示が詰まります。対象は Input / Select / Table / List / Tabs / Dropdown / Sidebar などです。テーマ・パレットとは独立に組み合わせられます。

```html
<html data-theme="dark" data-density="compact">
```

## CSS のレイヤーについて

Kaze の CSS はすべて `kaze` 配下のカスケードレイヤー（`kaze.tokens` → `kaze.reset` → `kaze.components` → `kaze.utilities`）に入っています。`css/components` などを個別に読み込んでも、各ファイルが自分のレイヤーを宣言するので順序は保たれます。レイヤー外のスタイル（CSS Modules、あなたのアプリの CSS）は常に Kaze より優先されます。

**Tailwind と併用する場合**は `kaze-design-system/css/core`（tokens + reset + components）を読み込み、`css/utilities` は読み込まないでください。`.flex` や `.hidden` のようなユーティリティ名が Tailwind と重なるためです。レイヤー名を `kaze.*` に分けているので、Tailwind の `components` / `utilities` レイヤーと混ざることはありません。

```tsx
import "kaze-design-system/css/core"; // Tailwind と併用
```

## 開発

Node.js 22 を使います（CI と同じ。`.nvmrc` があるので `nvm use` でそろいます）。

```bash
npm install
npm run dev           # Next.js 開発サーバー（http://localhost:4173、サンプル集 & ドキュメント）
npm run storybook     # Storybook 起動（http://localhost:6006）
npm run format:fix    # フォーマットと lint の自動修正（push 前に実行）
npm run typecheck     # TypeScript 型チェック
npm run test          # ユニットテスト（jsdom）
npm run build:lib     # ライブラリビルド（dist/ に出力）
```

PR を出す前に CI と同じ検査を手元で回す手順は [CONTRIBUTING.md](./CONTRIBUTING.md) の「PR を出す前に」にまとめています。

### リリース

main への push 時に GitHub Actions が Conventional Commits からバージョン（patch / minor / major）を判定し、build → `npm publish` → release コミットとタグの push を実行します。ライブラリ本体（`src/components/**`, `src/hooks/**`, CSS ファイル、`package.json` 等）への変更がある場合のみトリガーされます。詳しくは [CONTRIBUTING.md](./CONTRIBUTING.md) を参照してください。

## コントリビュート

バグ報告・機能リクエストは [Issues](https://github.com/yuki930/kaze-design-system/issues) へお願いします。開発の始め方、PR 前の検査、コンポーネント追加のチェックリストは [CONTRIBUTING.md](./CONTRIBUTING.md) にあります。

## ライセンス

[MIT](https://github.com/yuki930/kaze-design-system/blob/main/LICENSE)
