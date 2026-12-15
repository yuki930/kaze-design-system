# Changelog

All notable changes to this project are documented here.
This project follows [Conventional Commits](https://www.conventionalcommits.org/) for semver bumps and [Semantic Versioning](https://semver.org/).

## Conventions

Commit prefix determines the next version bump on release:

- `feat:` → **minor** bump (new feature, backward-compatible)
- `fix:`, `perf:`, `refactor:`, `docs:`, `chore:`, `build:`, `ci:` → **patch** bump
- `feat!:`, `fix!:`, `refactor!:` or a commit body containing `BREAKING CHANGE:` → **major** bump

CHANGELOG entries and version bumps are generated automatically by `.github/workflows/publish.yml` on every push to `main` that touches library source files.

### Compatibility policy (1.0 and later)

- A **major** release is the only place a breaking change can land: a removed or renamed prop, export, CSS class or token, or a changed default that alters behaviour.
- Before anything is removed it is deprecated for at least one **minor** release: it keeps working, is marked `@deprecated`, and warns once in development. Migration steps go in [MIGRATION.md](./MIGRATION.md).
- **Minor** releases add components, props and tokens. Intended visual changes to existing components also ship in a minor release and are listed in the notes.
- **Patch** releases fix bugs and never change the public API.

Before 1.0, minor releases could include breaking changes; see MIGRATION.md for moving from 0.x.
## [1.17.1] - 2026-12-15

### Bug Fixes

- fix: support React 18 in FAQ and Dropdown, and test React 18 and stories in CI (#112)

### Other

- docs: README と CONTRIBUTING を最新の API・サイズ・CI 検査にそろえる (#111)


## [1.17.0] - 2026-11-17

### Features

- feat(alert): add live and stop interrupting screen readers for static notes (#105)


## [1.16.0] - 2026-11-17

### Features

- feat(disclosure): add lazy and unmountOnClose (#104)


## [1.15.3] - 2026-11-17

### Bug Fixes

- fix(applayout): close the mobile drawer when a NavItem button is pressed (#103)


## [1.15.2] - 2026-11-17

### Bug Fixes

- fix(breadcrumb): include the position in item keys so repeated labels do not pile up (#102)


## [1.15.1] - 2026-11-16

### Other

- chore(deps-dev): bump the dev-dependencies group across 1 directory with 18 updates (#93)
- ci: build CHANGELOG entries from commit subjects only (#97)


## [1.15.0] - 2026-11-16

### Features

- feat: 氏名とフリガナの NameField（変換前の読みからフリガナを自動入力） (#96)
- feat: 電話番号の PhoneField（ハイフンの有無や全角数字、+81 を吸収し、数字だけで受け取る） (#96)
- feat: 郵便番号から住所までの AddressField と、郵便番号の欄の PostalCodeField（onLookup で住所を補完） (#96)


## [1.14.1] - 2026-11-16

### Other

- ci: check that stated component counts and the README table match the catalog (#94)


## [1.14.0] - 2026-11-16

### Features

- feat: useTableSort に sortBy を追加し、漢字の列を読みの順で並べられるようにする (#91)

### Other

- docs: correct the component count to 87 and explain the removed line-break rules (#89)


## [1.13.0] - 2026-11-11

### Features

- feat: add optional self-hosted Montserrat font (#87)


## [1.12.0] - 2026-11-04

### Features

- feat: 更新・保存状態の共通部品とダッシュボードの画面パターン (#84)


## [1.11.0] - 2026-11-01

### Features

- feat: chart y range options and smaller axis labels


## [1.10.0] - 2026-11-01

### Features

- feat: layout parts, Slider, chart selection and bands, number formatters


## [1.9.0] - 2026-10-31

### Features

- feat: kaze-init makes Gemini CLI read AGENTS.md (#81)


## [1.8.0] - 2026-10-30

### Features

- feat: tighter spacing on phones: 16px gutter, 14/12px card padding (#80)


## [1.7.0] - 2026-10-30

### Features

- feat: choose a font set with data-font, with Japanese typesetting tokens (#79)


## [1.6.0] - 2026-10-30

### Features

- feat: ink (墨) and indigo (藍) palettes, with a contrast check for every palette (#78)

### Other

- docs(site): redesign the top page around the real screen, AI and writing (#77)


## [1.5.0] - 2026-10-30

### Features

- feat: kaze-init, AGENTS.md template, Next.js starter and the AI start guide (#76)


## [1.4.0] - 2026-10-30

### Features

- feat: writing guide, kaze-design-system/writing and the kaze-copy checker (#75)


## [1.3.1] - 2026-10-30

### Bug Fixes

- fix: destructive Button uses the deeper red so white text reaches 4.8:1 (#74)


## [1.3.0] - 2026-10-30

### Features

- feat: AppLayout opens the sidebar in a Drawer below 768px (#73)


## [1.2.1] - 2026-10-29

### Bug Fixes

- fix: readable default Badge text and positive Metric change; sample colours and LP2 card line (#72)

### Other

- ci: stop the baseline commit from skipping CI on main (#71)


## [1.2.0] - 2026-10-29

### Features

- feat: AnnouncementBar and FeatureGrid spotlight, deprecate Hero badge (#70)


## [1.1.1] - 2026-10-29

### Bug Fixes

- fix: phone overflow in Metric, BarChart and List; pricing heading outline; nested docs frames (#69)


## [1.1.0] - 2026-10-29

### Features

- feat: Spinner, TypingIndicator, Link, VisuallyHidden, sortable Table and Button loading (#67)

### Other

- ci: release the latest main and push the tag before publishing to npm (#68)
- docs: usage examples type-checked, ⌘K search and mobile navigation (#66)
- chore(deps): bump actions/upload-artifact from 4 to 7 (#65)
- build: move to TypeScript 6 instead of 7 (#64)
- chore(deps-dev): bump jsdom from 28.1.0 to 30.1.3 (#62)


## [1.0.0] - 2026-10-29

### Features

- feat!: v1.0, remove the APIs deprecated in v0.10 (#63)


## [0.13.2] - 2026-10-29

### Bug Fixes

- fix: defaultTheme and Hero gradients; coverage 95%, Storybook on the docs site, visual regression tests (#57)


## [0.13.1] - 2026-10-29

### Bug Fixes

- fix: restore the v0.8 typography and the original chart palette (#56)


## [0.13.0] - 2026-10-29

### Features

- feat: DTCG token source and a colour-vision-safe chart palette (#55)


## [0.12.0] - 2026-10-29

### Features

- feat: design guidelines for all 73 components and generated props tables (#54)


## [0.11.0] - 2026-10-29

### Features

- feat: add Popover, Combobox, DatePicker (Japanese era) and Drawer (#53)


## [0.10.4] - 2026-10-29

### Other

- build: move to vite 8 and vitest 5 (#52)


## [0.10.3] - 2026-10-29

### Other

- chore(deps-dev): bump lucide-react from 0.575.0 to 1.61.0 (#49)


## [0.10.2] - 2026-10-29

### Other

- docs: rewrite the README intro and showcase copy, link npm from the top page (#51)


## [0.10.1] - 2026-10-29

### Other

- chore(deps-dev): bump @testing-library/jest-dom from 6.9.1 to 7.0.1 (#46)
- chore(deps-dev): bump the dev-dependencies group with 14 updates (#45)


## [0.10.0] - 2026-10-29

### Features

- feat: unify the component API vocabulary (tone, Size, value/onValueChange, asChild, data-state) (#50)


## [0.9.1] - 2026-10-29

### Bug Fixes

- fix: drop the lucide Github icon and split major dependency bumps (#44)

### Other

- chore(deps): bump actions/setup-node from 4 to 7 (#42)
- chore(deps): bump actions/checkout from 4 to 7 (#41)


## [0.9.0] - 2026-10-29

### Features

- feat: accessibility, Japanese input and typography overhaul (phase 1 of the "best in Japan" plan) (#40)


## [0.8.1] - 2026-10-29

### Bug Fixes

- fix: resolve all a11y lint warnings and stop charts jumping on first paint (#39)


## [0.8.0] - 2026-10-29

### Features

- feat: use the new charts in the sample dashboards; LineChart startAtZero (#38)


## [0.7.0] - 2026-10-28

### Features

- feat: add LineChart, ColumnChart, Heatmap, CategoryBar, ChartLegend and SegmentedControl (#37)

### Bug Fixes

- fix(site): link the docs and sample pages back to the GitHub repository (#36)


## [0.6.1] - 2026-10-28

### Other

- chore: introduce biome for lint / format and clean up unused files (#35)


## [0.6.0] - 2026-10-28

### Bug Fixes

- fix: セルフ点検で見つかった不具合・CI・ドキュメント・コンテンツの修正 (#32)

### Other

- ci: publish to npm via Trusted Publishing (OIDC) instead of NPM_TOKEN (#34)
- ci: fix invalid publish workflow and allow manual releases (#33)
- ci: add manual publish recovery workflow for tagged releases


## [0.5.0] - 2026-07-17

### Features

- feat: add kaze-design-system/marketing subpath export (#30)
- feat: introduce density tokens with data-density=compact support (#31)
- feat: align status variant vocab, zero runtime deps, and overhaul demo content

### Bug Fixes

- fix(landing): wire GitHub buttons to the actual repo URL

### Other

- docs: present component catalog as Application UI / Marketing two-layer taxonomy (#29)
- docs: add CONTRIBUTING.md, issue/PR templates, and bundle size tooling

## [0.4.2] - 2026-04-12

### Bug Fixes

- fix(test): unbreak vitest unit + storybook browser test suites

### Other

- docs: drop Zinc-based from generate-llms.mjs boilerplate + add docs:stories npm script
- chore(stories): add stub stories for remaining 26 compound components
- ci: exclude *.stories.tsx and *.test.tsx from publish trigger

## [0.4.1] - 2026-04-12

### Other

- chore: add Storybook stories for 16 previously-uncovered components
- docs: rewrite Zinc-based intro copy for non-designer audience
- docs: add sample page links + clearer overview to README

## [0.4.0] - 2026-04-12

### Features

- feat: add Disclosure component and relax useLegendToggle types
- feat(docs): auto-extract component Props from TypeScript sources

### Other

- ci: drive semver bumps from Conventional Commit prefixes
- ci: only publish when library source changes + refresh README

## [0.3.3] - 2026-04-12

Baseline release (initial CHANGELOG). Prior releases are documented via git tags.

### Features (v0.3.0)

- Add StatusBadge component for data-status display (live / stale / missing / manual / loading) (#25)
- Add HelpButton component — click-activated help popover with outside-click / ESC dismissal (#24)
- Add `useLegendToggle` hook for interactive Recharts legends (#23)
- Add `size` prop (`sm` / `md` / `lg`) to EmptyState with `role="status"` (#26)

### Docs

- Add `/llms.txt` and `/llms-full.txt` generated from ComponentPage.tsx + TypeScript Props interfaces for AI-assistant discoverability
- Refresh ComponentsOverview and ComponentPage with new components
- Refresh README (package name, component count, AI assistants section)

### CI

- `publish.yml` now filters by paths so docs/app/scripts changes never trigger empty npm publishes
- Semver bump now driven by Conventional Commit prefixes, not fixed patch
