# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 概要

D-ZERO 株式会社の Lint/Formatter 設定パッケージ群を管理する Lerna + Yarn Workspaces のモノレポ。`@d-zero/`スコープ配下に各種 lint ツールの共有設定とカスタムプラグインを配置し、npm に publish する（fixed バージョンモード）。

## プロジェクト構成

作業前に以下のファイルを確認し、プロジェクトの状態を把握すること:

- `package.json` — scripts、devDependencies、Volta（Node/Yarn バージョン）
- `lerna.json` — fixed バージョンモード、`packages/@d-zero/*`
- `README.md` — 各パッケージの役割一覧
- `tsconfig.json` — TypeScript 設定（`@d-zero/tsconfig`を継承）
- `eslint.config.js` — ルートの ESLint 設定
- `cspell.json` — スペルチェック辞書
- `.github/renovate.json` — 依存更新設定

各パッケージの構成・依存関係は`packages/@d-zero/*/package.json`を参照すること。

## コマンド

- `yarn build` — 全パッケージビルド（`lerna run build`）
- `yarn test` — Vitest によるテスト実行
- `yarn lint` — tsc/eslint/prettier/textlint/cspell/secretlint/actionlint を直列実行
- `yarn lint:check` — CI 用（書き換えず検査だけ。actionlint を除く）
- リリース — 自動生成の Release PR で行う。バージョンやタグを手で作らず、`lerna version`を手で実行しない（`yarn release`系の scripts はない）。手順は`.claude/skills/npm-publish/SKILL.md`参照
- `yarn commit`/`yarn co` — Commitizen 経由のコミット作成

### コマンド制約

- **yarn のみ使用**: npm/pnpm/bun/deno によるコマンド実行は禁止
- **パッケージディレクトリに cd しない**: 常にリポジトリルートから実行
- **ビルドは`yarn build`のみ**: `npx tsc`、`lerna run build --scope`等の個別指定は禁止
- **コマンドの連続実行禁止**: `&&`、`;`、改行によるコマンド連結をしない。1回の Bash 呼び出しで1コマンドのみ実行する。連結されたコマンドは settings.json の permissions allow/deny でパターンマッチできず、毎回ユーザーの手動承認が必要になり効率が大幅に低下する
- **main / dev / v6 ブランチでの作業・コミット禁止**: 作業開始前に`git branch --show-current`で現ブランチを確認し、これらのブランチにいる場合は`git switch -c <topic>`でトピックブランチを作ってから作業する（例外はない。リリースのコミットは Release PR が生成し、公開後の`dev`への反映は公開処理が行う）

## ブランチ構成

系列の定義は`.github/release-lines.json`。

| ブランチ | 役割                                                                                                                                                     |
| -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `dev`    | デフォルトブランチ。現行メジャー（v5）の開発系列。Renovate の更新と通常の PR が入り、Merge Queue を通る                                                  |
| `main`   | 現行メジャーの公開ブランチ。自動生成の Release PR だけが入り、直接コミットしない。マージで npm に公開され（`latest`）、公開後に`main`が`dev`へ反映される |
| `v6`     | 次メジャー（v6）の系列。開発と公開を同じブランチで行い、プレリリース（`alpha`）だけを出す。`dev`の変更は自動では入らない。取り込むかはユーザーが決める   |

- リリースは Release PR（`Release vX.Y.Z`）で行う。利用者に影響する変更が3日たつと、`Release PR`ワークフローが系列ごとに作る。マージで`Publish`ワークフローが、全パッケージを OIDC Trusted Publishing（provenance 付き）で公開し、タグを付ける。`dev`の Release PR は`main`へ、`v6`の Release PR は`v6`へマージする。手順は`.claude/skills/npm-publish/SKILL.md`
- Release PR は、`main`（現行系列）では人間の Approve が2件必要で、`v6`では1件。Approve と Full CI のあと、自動でマージされる。Approve するのは公開の承認
- バージョン、`CHANGELOG.md`、`lerna.json`の版、タグは Release PR と公開処理が生成する。手で上げない。タグは公開処理の GitHub App だけが作る。Release PR には push しない
- `v6`を`dev`/`main`にマージするのは、`v6`を正式版にするときだけ（`.claude/skills/major-rotation/SKILL.md`）
- `Fixes #N`が issue を閉じるのはデフォルトブランチ（`dev`）へのマージだけ。`v6`への PR では`merged`スキルが手で閉じる
- CI（`test.yml`）は`dev`/`v6`/`main`向けの PR で起動する。`v6`向けの PR の必須チェックは`ci-ok`・`lines-check`・`full-ci-ok`、`dev`は`ci-ok`・`lines-check`
- Full CI（`full-ci.yml`、ubuntu と macOS）は、Release PR（`release`ラベル）と、Nightly で動く

## パッケージ依存関係

カスタムルール／プラグインが対応する設定パッケージから参照される構造:

- `@d-zero/csstree-scss-syntax` ← `@d-zero/stylelint-rules` ← `@d-zero/stylelint-config`
- `@d-zero/eslint-plugin` ← `@d-zero/eslint-config`
- `@d-zero/cz-config` ← `@d-zero/commitlint-config`

その他の`*-config`パッケージ（`cspell-config`, `lint-staged-config`, `markuplint-config`, `prettier-config`, `pug-lint-config`, `textlint-config`）は独立しており、相互依存はない。コミット順序は`.claude/skills/git/SKILL.md`のティア表を参照。

## 依存関係の追加

- バージョンは固定で追加する（`yarn add foo@1.2.3`）。`^`/`~`を付けない
- **追加したら`.github/renovate.json`の`packageRules`を確認する**。そのパッケージが既存の`groupName`グループに入るべきか、新しいグループを作るべきかを判断する
  - `config:recommended`は`group:monorepos`を含むため、**同一 monorepo から公開されるパッケージ群は設定なしで自動的に束ねられる**。手で書く必要はない
  - 手当てが必要なのは Renovate が推測できない**ベンダー横断の結合**（本体と型定義のペア、peer dependency で結ばれた別ベンダーのパッケージ、自前の`@d-zero/*`パッケージ群など）
  - グループ化の基準は「**片方だけバージョンが上がった状態でビルドと型チェックが通るか**」。通らないなら同じ`groupName`にまとめる
- グループ化を怠ると、Renovate が個別に PR を作り、片方だけマージされた中間状態で CI が赤になる。結果として**両方の PR がマージできなくなる**
- グルーピングの現状は`git branch -r --list 'origin/renovate/*'`で確認できる。`*-monorepo`サフィックスのブランチは`group:monorepos`による自動グループ

## ドキュメント原則

- コードには How、テストコードには What、コミットログには Why、コードコメントには Why not（必要なら Why も）を書く
- JSDoc は公開 API の API ユーザー向け文書（WHAT/HOW/WHY + `@example`必須）。非公開 API は必須にしない
- 実装計画由来の相対概念（Phase/Step 番号、「本 PR」「今回」「旧実装」「導入予定」）を JSDoc・テスト名・ドキュメントに書かない。コードコメント・JSDoc・テスト名に issue/PR 番号も書かず、理由そのものを書く（例外は PR 本文とコミットメッセージ）

## 判断基準

- **変更・修正・レビュー指摘を採用するかは 2 つで決める**: 共有設定・カスタムルールとして、利用側リポジトリで D-Zero のフロントエンドガイドライン（`d-zero-dev/frontend-guidelines`）どおりの lint/format 結果になること（誤検知と見逃しがなく、利用側の lint・ビルドが通る）。製品の振る舞いでない変更（tooling・docs・CI・skills）では「宣言した意図に対する正しさ」と「既存コードとの一貫性」。実装コスト、diff の大きさ、影響件数、「軽微」は基準ではなく、スキップ・先送り・質問の理由にならない
- **基準が決めることは聞かずにやる**。質問は、基準が決めないことと、リポジトリ外への書き込みのためにある（質問の種別は`impl`スキルが定める）。Claude は「持ち越す」「スキップする」「そのままにする」を自分で決めない。それらは質問に対するユーザーの回答としてだけ存在し、「あとで」「別 PR で」「意図的に変更しない」と書く応答・PR 本文・コミットは、その質問と回答を指せなければならない
- **レビュー指摘は直すか、証拠を添えてユーザーに出す**。「false positive」「元からあった」「意図どおり」はユーザーに対して主張することであって、Claude が 1 人で指摘を閉じる手段ではない

## セキュリティ

### 機密情報の取り扱い

- `.env`、`.env.*`等の機密ファイルを読み取り・編集・コミットしない（機密ファイルの判断は`.gitignore`を参考にすること）
- コミット前に`git diff --staged`で機密情報（API キー、トークン、パスワード、企業名、顧客情報）が含まれていないか確認する
- **サンプル値は予約済み慣例に従う**: ドメインは`example.com`/`*.example`/`*.test`等（RFC 2606/6761）、IP は TEST-NET。実在の無関係ドメイン、未取得の創作ドメイン、案件識別子、実データ・実コーパスの断片を成果物に残さない（詳細は`.claude/skills/git/SKILL.md`のサンプル値慣例チェック）
- 環境変数やシークレットをコード内にハードコードしない

### サプライチェーン保護

- **yarn dlx は完全禁止**: ローカルパッケージを使わずリモートから直接実行するため、サプライチェーン攻撃に脆弱
- **npx は原則使わない**: package.json の scripts で定義されたコマンドを`yarn <script>`で実行すること
- 新しい依存パッケージの追加は慎重に。既存の依存で解決できないか先に確認する
- `yarn add`する前にパッケージの信頼性（ダウンロード数、メンテナンス状況、既知の脆弱性）を確認する
- `yarn add`する場合はバージョンを固定する（例: `yarn add foo@1.2.3`）
- lockfile（yarn.lock）の手動編集は禁止

## スキル

タスクに応じて`.claude/skills/`配下のスキルを参照すること。

| スキル          | パス                                      | 用途                                                                                                                                                                         |
| --------------- | ----------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| git             | `.claude/skills/git/SKILL.md`             | コミット作成・メッセージ形式・事前チェック・破壊的変更の扱い                                                                                                                 |
| pr              | `.claude/skills/pr/SKILL.md`              | プルリクエストの作成とプッシュ（本文の節構成、CI 監視）                                                                                                                      |
| merged          | `.claude/skills/merged/SKILL.md`          | マージ後の手順（外部作者への完了コメント、issue への報告）                                                                                                                   |
| create-issue    | `.claude/skills/create-issue/SKILL.md`    | 原因まで調べて Issue を起票する（持ち越しの引き継ぎ先）                                                                                                                      |
| grill-me        | `.claude/skills/grill-me/SKILL.md`        | 計画・設計の合意形成                                                                                                                                                         |
| plan-review     | `.claude/skills/plan-review/SKILL.md`     | plan モードの計画（impl のフェーズ A）を別コンテキストのサブエージェントがレビューし、判定が「書き直す」なら計画の全体を書き直して再レビューする（`/plan-review`でだけ起動） |
| impl            | `.claude/skills/impl/SKILL.md`            | 合意済み計画の実装・検証・持ち越しの Issue 化・PR 作成・マージ後の台帳確認                                                                                                   |
| npm-publish     | `.claude/skills/npm-publish/SKILL.md`     | リリース（Release PR の確認、公開の監視と検証、失敗時の対応）                                                                                                                |
| major-rotation  | `.claude/skills/major-rotation/SKILL.md`  | 系列の移行（次メジャーの開始と正式版化、旧系列の終了）                                                                                                                       |
| product-manager | `.claude/skills/product-manager/SKILL.md` | リポジトリ分析、ドキュメント生成・レビュー、PR レビュー                                                                                                                      |
| qa-engineer     | `.claude/skills/qa-engineer/SKILL.md`     | コードレビュー、テスト品質チェック、カバレッジ改善                                                                                                                           |
