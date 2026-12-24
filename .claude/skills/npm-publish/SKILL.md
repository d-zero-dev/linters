---
name: npm-publish
description: リリース（Release PRの確認とマージ、昇格の指示、公開の監視と検証、失敗したときの復旧）
when_to_use: ユーザーが「リリースして」「publishして」「Release PRを見て」「/npm-publish」と指示した場合
disable-model-invocation: true
---

# 仕組み

- 利用者に影響する変更が未公開のまま3日経過すると、`Release PR`ワークフローが系列ごとにRelease PRを作成する。手動起動の場合は、3日の経過を待たずに作成できる
- Release PRをマージすると、`Publish`ワークフローがパッケージを公開し、npmに公開されたバージョンとdist-tagを確認する。現行系列では、`main`を`dev`に反映する
- Release PRのマージには、人間のApproveが2件必要（コードオーナーが3人以上のため）。`main`へのRelease PR（現行系列）でも`v6`へのRelease PRでも、2件のApproveがあり、Full CIが成功すると、自動でマージされる。`v6`では、GitHubの設定上は1件でも手動でマージできるが、2件になるまでマージしない
- 系列は、`dev`（現行系列の5.x。`main`から`latest`として公開する）と`v6`（次メジャー系列。`v6`から`alpha`として公開する）の2つ
- 公開するパッケージは、「対象パッケージ」の14パッケージ（`dev`とは一部が異なる）。Lernaのfixedモードなので、バージョンは`lerna.json`の1つで管理する
  - 正式版（`latest`）のリリースでは、前回のリリースから変更のあったパッケージだけが新しいバージョンで公開され、変更のないパッケージは前のバージョンのまま残る。これは正常な動作で、公開の確認で新しいバージョンが見つからなくても異常ではない
  - プレリリース（`alpha`など）のリリースでは、`@d-zero/release-automation`が`--force-publish`を付けて実行するので、全パッケージが新しいバージョンで公開される
- **公開は取り消せない**。マージ、手動起動、再実行の前に、対象と内容を提示してユーザーの確認を得る
- タグの作成、`npm publish`、`main`や系列のブランチへの直接のpush、`lerna version`を手動で実行しない。すべてワークフローが実行する

# 対象パッケージ

| ディレクトリ                          | npmのパッケージ名            |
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

- Release PRがなければ、直近に実行された`Release PR`ワークフローのジョブサマリーで、系列ごとの判断（`reason`）を確認し、ユーザーに報告する
- `release-blocker`のIssueがある系列では、新しいRelease PRが作成されない。先に、Nightlyが失敗した原因を修正し、Nightlyを再実行する

# 2. Release PRの手動での作成（3日の経過を待たずに公開する場合）

対象の系列と、昇格（alphaからbeta、rcから正式版など、リリースの段階を上げること）をするかどうかをユーザーに確認してから、手動起動する。

```bash
gh workflow run release-pr.yml --repo d-zero-dev/linters -f line=<branch> -f promote=none
```

- `<branch>`は`dev`（現行系列）か`v6`（次メジャー系列）
- 昇格（alpha→beta、beta→rc、rc→正式版）では、`promote`に`beta`、`rc`、`stable`のどれかを指定する。ユーザーが明示的に指示した場合だけ実行する。途中の段階は省略できる（alpha→正式版など）。前の段階に戻すことと、同じ段階への昇格はできない
- 次のメジャーの正式版は、`major-rotation`スキルで`v6`を`dev`にマージした後に、`promote=stable`で`dev`のRelease PRを作成する
- 最初のRelease PRを`main`のRulesetより先に作成すると、`Release PR`ワークフローが自動マージの有効化で失敗する。Rulesetを作成してから、再度手動起動する

# 3. Release PRの確認

```bash
gh pr view <number> --repo d-zero-dev/linters
gh pr diff <number> --repo d-zero-dev/linters
gh pr checks <number> --repo d-zero-dev/linters
```

バージョン、変更履歴、利用者に影響する変更の一覧、`full-ci-ok`と`release-pr-verified`の結果をユーザーに提示する。

- 前回の公開以降の振る舞いの変更を、`git log --grep='Behavior change' v<前回のバージョン>..origin/<branch>`で検索し、リリース内容として提示する（`git`スキルの「破壊的変更と振る舞いの変更」を参照）
- `dev`（5.xの正式版）へのPRに、破壊的変更のマーカー（`!`、`BREAKING CHANGE:`）が付いたコミットがあると、CIの`commit-check`が失敗する。それでも`dev`に含まれている場合は、次のバージョンが系列のメジャーを超えるので、Release PRは作成されない（ジョブサマリーに`6.0.0 is above v5; a breaking change on this line needs a person's decision`と出力される）。その場合は、ユーザーに提示して停止する（メジャーバージョンを上げるかどうかは人間が決める）
- Release PRにはpushしない
- 利用者に影響する変更（`feat`、`fix`、公開パッケージの`dependencies`の変更）の内容か、`@d-zero/release-automation`のバージョンが変わると、未承認のRelease PRは自動で更新される。CIやlintの設定など、利用者に影響しない変更だけでは更新されない（判断は`up-to-date`と出力される）。再作成が必要な場合は、そのRelease PRをクローズしてから手動起動する
- 承認済みの（Approveが1件でもある）Release PRは凍結される。その後の変更は、次のRelease PRに含まれる
- Release PRが生成する`CHANGELOG.md`は、整形の検査（`.prettierignore`。`v6`では`lint:oxfmt`の対象の指定）とtextlint（`.textlintignore`）の対象外にしている。コミットの本文がそのまま記載され、後から修正できないため

# 4. マージ

- 2人がApproveすると、Full CIが成功した後に自動でマージされる。1人目のApproveで凍結される
- ClaudeはApproveもマージもしない

# 5. 公開の監視と検証

```bash
gh run list --repo d-zero-dev/linters --workflow publish.yml --limit 1
gh run watch <run-id> --repo d-zero-dev/linters --exit-status
```

完了したら、各パッケージのバージョンとdist-tagを確認する。

```bash
npm view <package> dist-tags
```

- `dev`のRelease PR（正式版）：Release PRでバージョンが変更されたパッケージ（Release PRの差分の`packages/@d-zero/*/package.json`）が新しいバージョンで公開され、`latest`が更新されている。`alpha`は更新されない。バージョンが変更されていないパッケージは、確認の対象にしない
- `v6`のRelease PR：`alpha`が更新されている。`latest`は更新されない
- provenance（ビルドの来歴）：`npm view <package>@<version> dist.attestations.provenance.predicateType`が`https://slsa.dev/provenance/v1`になっている
- タグ：`v<version>`が作成されている（`gh api repos/d-zero-dev/linters/git/ref/tags/v<version>`）
- `dev`への反映（現行系列だけ）：`gh api repos/d-zero-dev/linters/compare/dev...main --jq .ahead_by`が`0`になっている

# 6. 失敗したとき

| 段階                                                     | 対処                                                                                                                                                                                                        |
| -------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 検証（`was not generated by the Release App`など）       | 公開されていない。Release PRを再作成する                                                                                                                                                                    |
| 未公開のパッケージ（`was never published`）              | プレースホルダーのバージョンの手動での公開と、Trusted Publisherの設定をユーザーに依頼し、`Publish`を再実行する                                                                                              |
| 公開（3回試しても失敗）                                  | 原因（npmの障害、認証、E422など）を調査してユーザーに提示する。原因が解消したら`gh run rerun <run-id> --failed`を実行する。公開済みのパッケージはスキップされる                                             |
| `dev`への反映（コンフリクト、`ci-ok`の失敗）             | 原因を修正して`Publish`を再実行する。`dev`に手動でpushしない                                                                                                                                                |
| Release PRの`test`と`full`が、整形の検査かtextlintで失敗 | 生成されたファイル（`CHANGELOG.md`。メジャーの最初の正式版では`.github/renovate.json`も）が検査の対象に含まれている。対象外にする設定を確認し、修正を系列のブランチにマージしてから、Release PRを再作成する |

恒久的に公開できないバージョンは、ユーザーの明示的な指示があれば欠番にできる。その場合も、次のバージョンはRelease PRで公開する。

誤ったバージョンを公開した場合は、unpublishせずに`npm deprecate <package>@<version> "<理由>"`で非推奨にし、修正版を新しいバージョンとしてRelease PRで公開する。この判断は、必ずユーザーに確認する。
