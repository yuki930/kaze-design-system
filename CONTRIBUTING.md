# Contributing to kaze-design-system

ようこそ！kaze への貢献を検討いただきありがとうございます。このガイドは、Issue 報告から PR 作成・リリースまでの流れをまとめたものです。

## 目次

- [開発環境のセットアップ](#開発環境のセットアップ)
- [PR を出す前に](#pr-を出す前に)
- [コミットメッセージ規約](#コミットメッセージ規約)
- [コンポーネント追加のチェックリスト](#コンポーネント追加のチェックリスト)
- [テスト](#テスト)
- [バンドルサイズの確認](#バンドルサイズの確認)
- [リリース](#リリース)
- [コードスタイル](#コードスタイル)

---

## 開発環境のセットアップ

Node.js 22 を使ってください（CI と同じバージョン。`.nvmrc` があるので nvm / fnm なら `nvm use` でそろいます）。`package.json` の `engines` は利用者向けの下限（>=18）で、開発には 22 を想定しています。

```bash
git clone https://github.com/yuki930/kaze-design-system.git
cd kaze-design-system
nvm use        # .nvmrc の Node 22 に切り替え（任意）
npm install
npm run dev    # http://localhost:4173/docs/components で全コンポーネントを確認
```

主なコマンド:

| コマンド | 用途 |
|---|---|
| `npm run dev` | Next.js 開発サーバー (port 4173, Turbopack)。`/docs/components` にアクセスして全コンポーネントを確認 |
| `npm run storybook` | Storybook 起動 (port 6006) |
| `npm run format:fix` | biome でフォーマット + 安全な lint 自動修正（push 前に必ず実行） |
| `npm run lint` | biome lint。新規コードでは警告も出さない |
| `npm run typecheck` | TypeScript 型チェック |
| `npm test` | Vitest の unit テスト（`npm run test:coverage` でカバレッジ、`npm run test:storybook` でブラウザテスト） |
| `npm run test:watch` | Vitest watch モード |
| `npm run build:lib` | ライブラリビルド (`dist/` 生成) |
| `npm run tokens` | `tokens/*.tokens.json` から `tokens.css` と `src/tokens/generated.ts` を再生成 |
| `npm run docs:llms` | `public/llms.txt` / `public/llms-full.txt` 再生成 |
| `npm run docs:stories` | 欠けている `*.stories.tsx` を自動生成 |
| `npm run docs:check-catalog` | README などに書いたコンポーネント数と一覧表がカタログと一致するか検査 |
| `npm run docs:check-usage` | docs サイトの使用例が実際の API で型チェックを通るか検査 |
| `npm run docs:check-copy` | docs・デモ・README の日本語が[文言ガイド](https://kaze-design-system.vercel.app/docs/writing)に沿っているか検査（先に `npm run build:lib` が必要） |
| `npm run size` | バンドルサイズレポート |

---

## PR を出す前に

CI（`.github/workflows/ci.yml`）は次の検査を順に実行します。落ちる前に手元で同じものを回せます。

```bash
npm run format:fix                # 整形と lint の自動修正（CI は biome ci . で検査）
npm run typecheck
npm run test:coverage             # カバレッジの基準を下回ると落ちる
npm run build:lib                 # docs:check-copy はこのビルド結果を使う
npm run docs:check-copy
npm run tokens -- --check         # tokens.css が JSON から再生成済みか
npm run docs:check-usage
npm run docs:check-catalog
npm run docs:llms && git diff --exit-code -- public/llms.txt public/llms-full.txt src/views/docs/generated/props.json
```

変更した範囲によって、最低限これだけは回してください。

| 変えたもの | 回すコマンド |
|---|---|
| コンポーネントの props や JSDoc | `npm run docs:llms`（生成物をコミット）、`npm run docs:check-usage` |
| `tokens/*.tokens.json` | `npm run tokens`（生成物をコミット）、`npm test`（コントラスト検査を含む） |
| README・CLAUDE.md のコンポーネント数や一覧 | `npm run docs:check-catalog` |
| 画面やドキュメントの日本語 | `npm run build:lib && npm run docs:check-copy` |
| 見た目 | 下記「見た目の差分テスト（VRT）」 |

---

## コミットメッセージ規約

**このプロジェクトは [Conventional Commits](https://www.conventionalcommits.org/) に従います。** コミットメッセージの prefix が自動リリース時の semver bump レベルを決定するため、正しく選んでください。

| Prefix | 用途 | semver |
|---|---|---|
| `feat:` | 新機能、新コンポーネント、新 hook | **minor** |
| `fix:` | バグ修正 | patch |
| `perf:` | パフォーマンス改善 | patch |
| `refactor:` | リファクタ（API 不変） | patch |
| `docs:` | ドキュメント変更のみ | patch（※ 本体変更なしなら publish されない） |
| `chore:` / `build:` / `ci:` | その他のメンテナンス | patch |
| `feat!:` / `feat(scope)!:` など `!` 付き、または本文に `BREAKING CHANGE:` | 破壊的変更 | **major** |

複数の変更を含む場合、**一番重い prefix** を使ってください（例: 新コンポーネント + バグ修正 → `feat:`）。

破壊的変更は事前に Issue でディスカッションしてからマージしてください。

---

## コンポーネント追加のチェックリスト

新しいコンポーネントを追加する際は、以下をすべて満たすようにしてください:

- [ ] **実装**: `src/components/<Name>/<Name>.tsx` + `index.ts`
- [ ] **export 登録**: `src/components/index.ts` に追加（Marketing レイヤーのコンポーネントは `src/components/marketing.ts` にも追加）
- [ ] **CSS**: `components.css` に BEM 記法で追記（`.component`, `.component__element`, `.component--modifier`）
- [ ] **デザイントークン使用**: ハードコードしたカラー/スペースではなく `var(--color-*)` / `var(--space-*)` / `var(--radius-*)` 等を使用
- [ ] **Client/Server**: Portal / state・effect・ref 操作あり → `"use client"` 必須。barrel（`index.ts` / `marketing.ts`）が `"use client"` 境界なので、`useId` だけ使う要素などは個別ファイルに付けなくてよい
- [ ] **ドキュメントサイト**:
  - `src/views/docs/ComponentsOverview.tsx` のカテゴリに追加
  - `src/views/docs/ComponentPage.tsx` の `componentDocs` にエントリ追加（preview / props / usage）
- [ ] **Storybook story**: `<Name>.stories.tsx` を作成（`npm run docs:stories` で雛形自動生成、compound なら手書き）
- [ ] **llms.txt 再生成**: `npm run docs:llms`
- [ ] **カタログと件数**: README の一覧表と、README・package.json・CLAUDE.md などに書いた件数を更新し、`npm run docs:check-catalog` が通る
- [ ] **フォーマット / lint**: `npm run format:fix` を実行し、`npm run lint` が通る
- [ ] **型チェック**: `npm run typecheck` が通る
- [ ] **テスト**: `npm test`（ユニット）と `npm run test:storybook` が通る

---

## テスト

- **ユニットテスト**: `src/**/*.test.tsx` に jsdom 環境で配置
- **Storybook ブラウザテスト**: `*.stories.tsx` は Vitest の Chromium ブラウザプロジェクトで smoke test される
- 新規コンポーネントは最低限 1 つの story を追加すること（自動で browser test の対象になる）

```bash
npm test                 # ユニットテストのみ（publish で実行）
npm run test:coverage    # ユニットテスト + カバレッジ（CI で実行。基準を下回ると落ちる）
npm run test:storybook   # Storybook ブラウザテストのみ
npm run test:all         # 全テスト実行
```

### カバレッジ

`vitest.config.ts` の `coverage.thresholds` が基準です。今の数字のすぐ下に置いているので、テストを足して上がったら基準も上げてください。HTML のレポートは `coverage/index.html` に出ます。

### 見た目の差分テスト（VRT）

PR ごとに GitHub Actions の「Visual regression」が、Storybook の全ストーリーのスクリーンショットを `vrt/__screenshots__` の基準画像と比べます。差分があると落ち、Artifacts の `vrt-report` で差分の画像を確認できます。

- 見た目を意図して変えたときは、Actions の「Visual regression」を PR のブランチで手動実行し、`update` にチェックを入れる。新しい基準画像がそのブランチにコミットされる
- 基準画像はフォントの描画をそろえるため Linux（CI）で作る。ローカルの macOS で `--update-snapshots` を実行してコミットしない
- ローカルで比べたいときは `npm run vrt:build && npm run vrt`（Chromium が必要: `npx playwright install chromium`）

---

## バンドルサイズの確認

```bash
npm run size
```

- v1.17.0（90 コンポーネント）時点で、コンポーネント JS の合計 (gzip) が **~80 kB** / CSS 合計 (gzip) が **~34 kB** です
- 新しいコンポーネント追加で想定外に大きく膨らんでいないか確認してください
- 特に `lucide-react` から大量のアイコンを import していないか注意（個別 import 推奨）

---

## リリース

**リリースは自動化されています。** `main` への push で GitHub Actions (`publish.yml`) が:

1. 型チェックとユニットテストを実行
2. Conventional Commit prefix から semver bump を判定
3. `npm version <bump>` でバージョン更新、`CHANGELOG.md` に新エントリを追記、`llms.txt` を再生成（この時点ではまだ push しない）
4. `npm run build:lib` でビルド
5. `npm publish` で npm に公開
6. 公開に成功したら `release: vX.Y.Z [skip ci]` コミット + タグを push

ビルドや公開に失敗した場合は何も push されないので、原因を直して再度 push すれば同じバージョンでやり直せます。タグだけ先に作られてしまった過去のリリースは `publish-recover.yml` を手動実行して公開します。

PR では `ci.yml` が型チェック・ユニットテスト・ライブラリビルド・公開型の `@/` エイリアス混入チェック・`npm pack --dry-run` を実行します。

**手動で `npm version` / `npm publish` / `git tag` を実行しないでください。** Action と競合します。

`src/components/**`, `src/hooks/**`, ルート CSS ファイル、`package.json` 等の **ライブラリ本体** への変更があった場合のみトリガーされます。README やドキュメント、scripts の変更では publish されません。

---

## コードスタイル

- **TypeScript strict モード** (strict + noUncheckedIndexedAccess) を維持すること
- **forwardRef** を使って ref を適切に転送
- **公開型に `@/` エイリアスを使わない**: tsc は paths を書き換えないため、export される型が参照するモジュールは相対パスで import する（CI でチェック）
- **`lucide-react` をコンポーネント本体で import しない**: optional peer なので、アイコンは inline SVG にするか `Icon` に外から渡す
- **JSDoc** を Props interface に追加すると、自動生成される docs / llms.txt / Storybook の argTypes に反映されます
- **CSS-in-JS / Tailwind は使わない**: 素の CSS + カスタムプロパティで統一
- **アクセシビリティ**: role / aria 属性を適切に設定、キーボード操作対応

---

## Issue 報告

バグや機能要望は [GitHub Issues](https://github.com/yuki930/kaze-design-system/issues) へお願いします。テンプレートが用意されています:

- **バグ報告**: 再現手順 / 期待する挙動 / 実際の挙動を含めてください
- **機能要望**: ユースケースと提案 API を含めてください

---

## 質問

実装方針に迷ったら、Issue を立てる前にまず [Discussions](https://github.com/yuki930/kaze-design-system/discussions) で相談してください。小さい修正でも歓迎します。
