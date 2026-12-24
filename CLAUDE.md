# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 概要

株式会社ディーゼロのリンターとフォーマッターの設定パッケージを管理する、LernaとYarn Workspacesのモノレポ。共有設定とカスタムプラグインを、`@d-zero/`スコープのパッケージとしてnpmに公開する。バージョンは全パッケージで共通（Lernaのfixedモード）。

## プロジェクト構成

作業の前に次のファイルを確認し、プロジェクトの状態を把握すること。

- `package.json`：scripts、devDependencies、Volta（Node.jsとYarnのバージョン）
- `lerna.json`：共通のバージョン、対象のパッケージ（`packages/@d-zero/*`）
- `README.md`：各パッケージの役割
- `tsconfig.json`：TypeScriptの設定（`@d-zero/tsconfig`を継承）
- `eslint.config.js`：ルートのESLintの設定
- `cspell.json`：スペルチェックの辞書
- `.github/renovate.json`：依存関係の更新の設定

各パッケージの構成と依存関係は、`packages/@d-zero/*/package.json`を参照すること。

## コマンド

- `yarn build`：全パッケージをビルドする（`lerna run build`）
- `yarn test`：Vitestでテストを実行する
- `yarn lint`：`yarn dedupe --check`、tsc、ESLint、Prettier、textlint、CSpell、secretlint、actionlintを順に実行する
- `yarn lint:check`：CI用。ファイルを書き換えずに検査だけを実行する（actionlintを除く）
- `yarn commit`、`yarn co`：Commitizenでコミットを作成する

リリースは、自動生成のRelease PRで行う。バージョンやタグを手動で作成せず、`lerna version`も手動で実行しない（`yarn release`などのscriptsはない）。手順は`.claude/skills/npm-publish/SKILL.md`を参照すること。

### コマンド制約

- yarnだけを使用する。npm、pnpm、bun、denoでコマンドを実行しない
- 常にリポジトリのルートでコマンドを実行する。パッケージのディレクトリに`cd`しない
- ビルドには`yarn build`だけを使用する。`npx tsc`や`lerna run build --scope`などで個別にビルドしない
- 1回のBash呼び出しで実行するコマンドは1つだけにする。`&&`、`;`、改行でコマンドを連結しない。連結すると`settings.json`のpermissionsのパターンに一致せず、毎回ユーザーの承認が必要になる
- `main`、`dev`、`v6`のブランチで作業もコミットもしない。作業の前に`git branch --show-current`で現在のブランチを確認し、これらのブランチにいる場合は`git switch -c <topic>`でトピックブランチを作成する。例外はない（リリースのコミットはRelease PRが生成し、公開後の`dev`への反映は公開処理が自動で行う）

## ブランチ構成

系列（1つのメジャーバージョンの開発と公開の流れ）は、`.github/release-lines.json`で定義している。

| ブランチ | 役割                                                                                                                                                                           |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `dev`    | デフォルトブランチ。現行系列（v5）の開発ブランチ。Renovateの更新と通常のPRを、マージキューを経由してマージする                                                                 |
| `main`   | 現行系列の公開ブランチ。自動生成のRelease PRだけをマージし、直接コミットしない。マージするとnpmに公開され（`latest`）、公開後に`main`が`dev`に反映される                       |
| `v6`     | 次メジャー系列（v6）のブランチ。開発と公開を同じブランチで行い、プレリリース（`alpha`）だけを公開する。`dev`の変更は自動では取り込まれない。取り込むかどうかはユーザーが決める |

- リリースはRelease PR（`Release vX.Y.Z`）で行う。利用者に影響する変更が未公開のまま3日経過すると、`Release PR`ワークフローが系列ごとにRelease PRを作成する。`dev`のRelease PRは`main`に、`v6`のRelease PRは`v6`にマージする
- Release PRをマージすると、`Publish`ワークフローがOIDC Trusted Publishing（provenance付き）でパッケージを公開し、タグを作成する。正式版では変更のあったパッケージだけを、プレリリースでは全パッケージを公開する。手順は`.claude/skills/npm-publish/SKILL.md`を参照すること
- Release PRのマージには、`main`（現行系列）でも`v6`でも、人間のApproveが2件必要。2件のApproveがあり、Full CIが成功すると、自動でマージされる。`v6`では、GitHubの設定上は1件でも手動でマージできるが、2件になるまでマージしない。Approveは公開の承認を意味する
- パッケージと`lerna.json`のバージョン、`CHANGELOG.md`、タグは、Release PRと公開処理が生成する。手動で変更しない。タグを作成するのは公開処理のGitHub Appだけ。Release PRにはpushしない
- `v6`を`dev`や`main`にマージするのは、`v6`を正式版にするときだけ（`.claude/skills/major-rotation/SKILL.md`を参照）
- `Fixes #N`でIssueが自動的にクローズされるのは、デフォルトブランチ（`dev`）にマージしたときだけ。`v6`へのPRでは、`merged`スキルがIssueをクローズする
- CI（`test.yml`）は、`dev`、`v6`、`main`へのPRで実行される。必須のチェックは、`dev`へのPRでは`ci-ok`と`lines-check`、`v6`へのPRでは`ci-ok`、`lines-check`、`full-ci-ok`
- Full CI（`full-ci.yml`。UbuntuとmacOS）は、Release PR（`release`ラベル）とNightlyで実行される

## パッケージ依存関係

次のパッケージは、ほかの`@d-zero/*`パッケージに依存している。`A ← B`は、BがAに依存していることを示す。

- `@d-zero/csstree-scss-syntax` ← `@d-zero/stylelint-rules` ← `@d-zero/stylelint-config`
- `@d-zero/eslint-plugin` ← `@d-zero/eslint-config`
- `@d-zero/cz-config` ← `@d-zero/commitlint-config`

そのほかのパッケージ（`cspell-config`、`lint-staged-config`、`markuplint-config`、`prettier-config`、`pug-lint-config`、`textlint-config`）は独立している。コミットの順序は、`.claude/skills/git/SKILL.md`の「パッケージのコミット順序」を参照すること。

## 依存関係の追加

- バージョンを固定して追加する（`yarn add foo@1.2.3`）。`^`や`~`は付けない
- 追加したら`.github/renovate.json`の`packageRules`を確認し、既存の`groupName`に追加するか、新しいグループを作成するかを判断する
  - 同じモノレポから公開されているパッケージは、`config:recommended`に含まれる`group:monorepos`で自動的にグループ化されるので、設定は不要
  - 設定が必要なのは、Renovateが関連を判別できない組み合わせ。本体と型定義、peer dependencyの関係にある別の開発元のパッケージ、自社の`@d-zero/*`パッケージなどが当てはまる
  - 片方だけバージョンを上げるとビルドか型チェックが失敗する組み合わせは、同じ`groupName`にまとめる
- グループ化しないと、RenovateがパッケージごとにPRを作成する。片方だけを更新した状態ではCIが失敗するので、どちらのPRもマージできなくなる
- 現在のグループは`git branch -r --list 'origin/renovate/*'`で確認できる。名前が`-monorepo`で終わるブランチは、`group:monorepos`によるグループ

## ドキュメント原則

- コードにはHow、テストコードにはWhat、コミットログにはWhy、コードコメントにはWhy not（必要ならWhyも）を書く
- JSDocは、公開APIの利用者に向けて書く。何をするか、どう使うか、なぜ必要かを説明し、`@example`を必ず付ける。非公開APIでは必須にしない
- 実装の経緯を知らないと意味が分からない表現（PhaseやStepの番号、「本PR」「今回」「旧実装」「導入予定」）を、JSDoc、テスト名、ドキュメントに書かない。コードコメント、JSDoc、テスト名には、IssueやPRの番号ではなく理由そのものを書く。PR本文とコミットメッセージは例外

## 判断基準

変更や修正をするかどうか、レビューの指摘を採用するかどうかは、次の基準で判断する。

- 共有設定とカスタムルールの変更：利用側リポジトリのlintとformatの結果が、ディーゼロのフロントエンドガイドライン（`d-zero-dev/frontend-guidelines`）どおりになること。誤検知と見逃しがなく、利用側のlintとビルドが成功すること
- パッケージの振る舞いに関わらない変更（ツール、ドキュメント、CI、スキル）：変更の目的を正しく満たし、既存のコードと一貫していること

実装コスト、diffの大きさ、影響する件数、軽微かどうかは、基準に含めない。スキップ、後回し、質問の理由にもしない。

基準で判断できることは、質問せずに実行する。質問するのは、基準では判断できない場合と、リポジトリの外に書き込む場合だけにする（質問の種別は`impl`スキルを参照）。「持ち越す」「スキップする」「そのままにする」は、Claudeの判断で選択せず、ユーザーに質問して決めてもらう。応答、PR本文、コミットに「あとで」「別PRで」「意図的に変更しない」と書く場合は、その根拠となる質問と回答を示せるようにする。

レビューの指摘は修正する。修正が不要だと判断した場合は、根拠とともにユーザーに提示する。「false positive」「元からあった」「意図どおり」を理由に、Claudeの判断だけで指摘を却下しない。

## セキュリティ

### 機密情報の取り扱い

- `.env`、`.env.*`などの機密ファイルを読み取らず、編集もコミットもしない（機密ファイルかどうかは`.gitignore`を参考に判断する）
- コミットの前に`git diff --staged`で、機密情報（APIキー、トークン、パスワード、企業名、顧客情報）が含まれていないか確認する
- サンプル値には、例示用に予約された値を使用する。ドメインは`example.com`、`*.example`、`*.test`など（RFC 2606、RFC 6761）、IPアドレスはTEST-NET。無関係な実在のドメイン、登録されていない架空のドメイン、案件の識別子、実際のデータや文章の一部を成果物に残さない（詳細は`.claude/skills/git/SKILL.md`の「サンプル値の確認」）
- 環境変数の値やシークレットをコードにハードコードしない

### サプライチェーン保護

- `yarn dlx`は使用禁止。ローカルのパッケージを使用せず、リモートのコードを直接実行するので、サプライチェーン攻撃を受けやすい
- `npx`は原則として使用しない。`package.json`のscriptsに定義されたコマンドを、`yarn <script>`で実行する
- 新しい依存パッケージは慎重に追加する。先に、既存の依存パッケージで解決できないか確認する
- `yarn add`を実行する前に、パッケージの信頼性（ダウンロード数、メンテナンス状況、既知の脆弱性）を確認する
- `yarn add`ではバージョンを固定する（例：`yarn add foo@1.2.3`）
- ロックファイル（`yarn.lock`）を手動で編集しない

## スキル

タスクに応じて、`.claude/skills/`のスキルを参照すること。

| スキル          | パス                                      | 用途                                                                                                                                                                       |
| --------------- | ----------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| git             | `.claude/skills/git/SKILL.md`             | コミットの作成、メッセージの形式、コミット前の確認、破壊的変更の扱い                                                                                                       |
| pr              | `.claude/skills/pr/SKILL.md`              | PRの作成とpush（本文の構成、CIの監視）                                                                                                                                     |
| merged          | `.claude/skills/merged/SKILL.md`          | マージ後の手順（PRへの完了コメント、Issueへの報告とクローズ）                                                                                                              |
| analyze-issue   | `.claude/skills/analyze-issue/SKILL.md`   | Issueの種類、深刻度、対象のラベルの判断（Issueの分類が話題になると、自動で読み込まれる）                                                                    |
| create-issue    | `.claude/skills/create-issue/SKILL.md`    | 原因を調査してIssueを起票する（`impl`と`pr`で持ち越した問題も、このスキルで起票する）                                                                                      |
| grill-me        | `.claude/skills/grill-me/SKILL.md`        | 計画と設計の合意形成                                                                                                                                                       |
| plan-review     | `.claude/skills/plan-review/SKILL.md`     | planモードで書いた計画のレビュー。別コンテキストのサブエージェントがレビューし、判定が「書き直す」なら計画の全体を書き直して再レビューする（`/plan-review`でだけ起動する） |
| impl            | `.claude/skills/impl/SKILL.md`            | 合意した計画の実装と検証、持ち越した問題の起票、PRの作成、マージ後の確認                                                                                                   |
| npm-publish     | `.claude/skills/npm-publish/SKILL.md`     | リリース（Release PRの確認、公開の監視と検証、失敗したときの対応）                                                                                                         |
| major-rotation  | `.claude/skills/major-rotation/SKILL.md`  | 系列の移行（次メジャー系列の開始、正式版への移行、旧系列の終了）                                                                                                           |
| product-manager | `.claude/skills/product-manager/SKILL.md` | メンテナンス性と互換性のレビュー、ドキュメントの作成とレビュー                                                                                                             |
| qa-engineer     | `.claude/skills/qa-engineer/SKILL.md`     | テストの品質のレビュー、カバレッジの改善案の提示                                                                                                                           |
