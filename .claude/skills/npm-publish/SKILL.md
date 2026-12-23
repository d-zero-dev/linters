---
name: npm-publish
description: リリース（Release PR の確認とマージ、昇格の指示、公開の監視と検証、失敗時の復旧）
when_to_use: ユーザーが「リリースして」「publish して」「Release PR を見て」「/npm-publish」と指示した場合
disable-model-invocation: true
---

# 仕組み

- 利用者に影響する変更が3日たつと、`Release PR` ワークフローが系列ごとに Release PR を作る。手動起動なら待たずに作れる
- Release PR をマージすると `Publish` ワークフローが公開し、npm の版と dist-tag を確かめ、現行系列なら `main` を `dev` に反映する
- このリポジトリのレビュー方式は共同開発。Approve と Full CI の後に自動でマージされる。必要な Approve は、`main` への Release PR（現行系列）が2件、`v6` への Release PR が1件
- 系列：`dev`（現行系列 5.x。`main` から公開し、`latest`）、`v6`（次メジャー。`v6` から公開し、`alpha`）
- 公開パッケージ：下の表（`v6` の14パッケージ。`dev` とは一部が違う）。Lerna の fixed モードなので、バージョンは `lerna.json` の1つ。安定版（`latest`）のリリースでは、前回のリリースから変更のあったパッケージだけが新しい版で公開され、変更のなかったパッケージは前の版のままになる（これは正しい。公開の確認で、新しい版が見つからなくても異常ではない）。プレリリース（`alpha` など）のリリースは、`@d-zero/release-automation` が `--force-publish` で実行するので、全パッケージが新しい版で公開される
- **公開は取り消せない**。マージ・手動起動・再実行の前に、対象と内容を示してユーザーの確認を取る
- タグの作成、`npm publish`、`main` や系列のブランチへの直接の push、`lerna version` の手動実行はしない。すべてワークフローが行う

# 対象パッケージ

| ディレクトリ                          | npm パッケージ名             |
| ------------------------------------- | ---------------------------- |
| `packages/@d-zero/commitlint-config`  | `@d-zero/commitlint-config`  |
| `packages/@d-zero/cspell-config`      | `@d-zero/cspell-config`      |
| `packages/@d-zero/cz-config`          | `@d-zero/cz-config`          |
| `packages/@d-zero/eslint-config`      | `@d-zero/eslint-config`      |
| `packages/@d-zero/eslint-plugin`      | `@d-zero/eslint-plugin`      |
| `packages/@d-zero/lint-staged-config` | `@d-zero/lint-staged-config` |
| `packages/@d-zero/markuplint-config`  | `@d-zero/markuplint-config`  |
| `packages/@d-zero/oxlint-config`      | `@d-zero/oxlint-config`      |
| `packages/@d-zero/oxlint-plugin`      | `@d-zero/oxlint-plugin`      |
| `packages/@d-zero/prettier-config`    | `@d-zero/prettier-config`    |
| `packages/@d-zero/pug-lint-config`    | `@d-zero/pug-lint-config`    |
| `packages/@d-zero/stylelint-config`   | `@d-zero/stylelint-config`   |
| `packages/@d-zero/stylelint-rules`    | `@d-zero/stylelint-rules`    |
| `packages/@d-zero/textlint-config`    | `@d-zero/textlint-config`    |

# 1. 状況の確認

```bash
gh pr list --repo d-zero-dev/linters --label release --state open
gh run list --repo d-zero-dev/linters --workflow release-pr.yml --limit 3
gh issue list --repo d-zero-dev/linters --label release-blocker --state open
```

- Release PR がなければ、直近の `Release PR` 実行のジョブサマリーで系列ごとの判断（`reason`）を確かめ、ユーザーに伝える
- `release-blocker` Issue があれば、その系列の新しい Release PR は作られない。Nightly の失敗を直して再実行するのが先

# 2. Release PR を作る（待たずに出す場合）

ユーザーに系列と昇格の有無を確認してから、手動起動する：

```bash
gh workflow run release-pr.yml --repo d-zero-dev/linters -f line=<branch> -f promote=none
```

- `<branch>` は `dev`（現行系列）か `v6`（次メジャー）
- 昇格（alpha→beta、beta→rc、rc→正式版）は `promote` に `beta`・`rc`・`stable` を指定する。ユーザーが明示したときだけ
- 次のメジャーの正式版は、`v6` を `dev` に入れた後（手順は `dev` の `.claude/skills/major-rotation/SKILL.md`）に、`dev` の Release PR を `promote=stable` で作る
- 最初の Release PR では、`main` の Ruleset の前に作ると、`Release PR` ワークフローが auto-merge の有効化で赤になる。Ruleset を作ってから、もう一度手動起動する

# 3. Release PR の確認

```bash
gh pr view <number> --repo d-zero-dev/linters
gh pr diff <number> --repo d-zero-dev/linters
gh pr checks <number> --repo d-zero-dev/linters
```

ユーザーに示すもの：バージョン、変更履歴、利用者に影響する変更の一覧、`full-ci-ok` と `release-pr-verified` の結果。

- 前回の公開以降の振る舞いの変更：`git log --grep='Behavior change' v<前回の版>..origin/<branch>` で集めて、リリース内容として示す（`git` スキルの「破壊的変更と振る舞いの変更」）
- 破壊的変更マーカー（`!`、`BREAKING CHANGE:`）：`dev`（5.x の安定版）の Release PR にマーカー付きコミットが入ると、全パッケージが次のメジャー（6.0.0）になりうる。バージョンが 6.0.0 になっているときは、Approve を求める前にユーザーに示して止まる（メジャーを切るかは人間が決める）
- Release PR には push しない
- 利用者に届く変更（`feat`・`fix`、公開パッケージの `dependencies` の変更）が変われば、未承認の Release PR は自動で作り直される。CI の設定や lint の設定など、利用者に届かない変更だけでは作り直されない（判断は `up-to-date`）。作り直したいときは、その Release PR を閉じて、手動起動する
- 承認済み（1件でも Approve がある）Release PR は凍結されている。後続の変更は次の Release PR に入る
- `lerna.json` の版と `CHANGELOG.md` は、Release PR が生成する。手で直さない

# 4. マージ

- 人間が Approve すれば、Full CI の後に自動でマージされる。エージェントは Approve もマージもしない
- `main` への Release PR は2人の Approve が必要。1人目の Approve で凍結される

# 5. 公開の監視と検証

```bash
gh run list --repo d-zero-dev/linters --workflow publish.yml --limit 1
gh run watch <run-id> --repo d-zero-dev/linters
```

完了後、各パッケージの版と dist-tag を確かめる：

```bash
npm view <package> dist-tags
```

- `dev` の Release PR（安定版）：Release PR が版を変えたパッケージ（Release PR の差分の `packages/@d-zero/*/package.json`）が、新しい版で公開され、`latest` が動く。`alpha` は動かない。版を変えなかったパッケージは、確認の対象にしない
- `v6` の Release PR：`alpha` が動く。`latest` は動かない
- 公開の証明（provenance）：`npm view <package>@<version> dist.attestations.provenance.predicateType` が `https://slsa.dev/provenance/v1`
- タグ `v<version>` が作られている（`gh api repos/d-zero-dev/linters/git/ref/tags/v<version>`）
- 現行系列では、`dev` に反映されたことも確かめる（`gh api repos/d-zero-dev/linters/compare/dev...main --jq .ahead_by` が `0`）

# 6. 失敗したとき

| 段階                                              | 対処                                                                                                                                                                  |
| ------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 検証（`was not generated by the Release App` 等） | 公開されていない。Release PR を作り直す                                                                                                                               |
| 未公開のパッケージ（`was never published`）       | ユーザーにプレースホルダー版の手動公開と Trusted Publisher の設定を依頼し、`Publish` を再実行する                                                                     |
| 公開（3回の再試行後も失敗）                       | 原因（npm の障害、認証、E422 等）を調べてユーザーに示す。直ったら `gh run rerun <run-id> --failed`。公開済みのパッケージは飛ばされる                                  |
| `dev` への反映（競合・`ci-ok` の失敗）            | 原因を直して `Publish` を再実行する。`dev` へ手で push しない                                                                                                         |
| Release PR の `test`・`full` が整形の検査で落ちる | 生成ファイルが整形の検査の対象に入っている。`package.json` の lint の scripts と除外の指定を確かめ、修正をその系列のブランチに PR で入れてから、Release PR を作り直す |

恒久的に公開できないバージョンは、ユーザーの明示の指示があれば欠番にできる。その場合も、次のバージョンは Release PR で出す。
