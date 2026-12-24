---
name: major-rotation
description: 系列の移行（次メジャー系列の開始、正式版への移行、旧系列の終了）。系列定義ファイル、Renovate、CI、SECURITY.md、文書、GitHubの設定をまとめて変更する
when_to_use: 系列の移行のIssue（rotation、end of support）を渡されたとき、またはユーザーが次メジャー系列の開始を指示したとき
disable-model-invocation: true
---

系列は`.github/release-lines.json`（系列定義ファイル）で定義している。最初にこのファイルを変更し、`release-automation lines-check`が報告する不一致を修正する。

リポジトリの外への書き込み（ブランチの作成とロック、Ruleset、Environment、dist-tag、Issueのクローズ）は、対象と内容を提示し、ユーザーの承認を得てから実行する。

# 1. 移行の種類の確認

| 契機                                                       | 移行                              |
| ---------------------------------------------------------- | --------------------------------- |
| ユーザーが次メジャー系列の開始を指示した                   | A. 次メジャー系列の開始           |
| ユーザーが次メジャー系列の正式版への移行を指示した         | B. 次メジャー系列の正式版への移行 |
| rotationのIssue（`Rotate the release lines after vX.0.0`） | C. 正式版の公開後の整理           |
| end of supportのIssue（`End of support for vN on ...`）    | D. 旧系列の終了                   |

対象のメジャーバージョンと移行の種類を、1つずつユーザーに確認する。

# 2. 移行ごとの変更

## A. 次メジャー系列の開始

前提：`dev`が正式版であること（`release-automation classify`で、現行系列が`[stable]`と出力される）。プレリリース中の場合は、開始できないことをユーザーに報告して停止する。

1. `dev`の最新のコミットから`v<次>`ブランチを作成する
2. 系列定義ファイルに`{ "branch": "v<次>", "role": "next" }`を追加する
3. 「3. 系列名を記載している場所」に挙げた場所を修正する
4. `v<次>`のRulesetを作成し、承認を求めるRulesetの`approvals`の対象に`v<次>`を追加する（`/repo-setup`の`references/rulesets.md`の「次メジャー系列のブランチ」を参照）。`approvals`の対象にないブランチのPRは、Approveがなくてもマージできてしまう
5. `v<次>`の`package.json`と`lerna.json`のバージョンを`<次>.0.0-alpha.0`にするPRをマージした後、最初のRelease PRを手動起動で作成する

## B. 次メジャー系列の正式版への移行

前提：`v<次>`がrcになっていること。

1. 現行系列の最新の正式版のタグから`v<現行>`ブランチを作成する：`git push origin v<現行の最新タグ>^{commit}:refs/heads/v<現行>`。Rulesetも作成し、`approvals`の対象に追加する（`references/rulesets.md`の「旧系列のブランチ」を参照）
2. 系列定義ファイルを変更する。`dev`は現行系列のままにし、`v<現行>`を`previous`として追加し、`v<次>`を削除する
3. `v<次>`を`dev`にマージするPRを作成する（`dev`のバージョンが`<次>.0.0-rc.n`になる）。系列定義ファイルの変更も同じPRに含める
4. 「3. 系列名を記載している場所」に挙げた場所を修正する。`v<現行>`には、旧系列に必要なファイルをそろえるPRを別に作成する（baseは`v<現行>`。`/repo-setup`の`references/workflows.md`の「系列のブランチに置くもの」を参照）
5. マージした後、`Release PR`ワークフローを`promote=stable`で手動起動する（`npm-publish`スキルを参照）。このRelease PRには、旧系列の定期的なlock file maintenanceを停止するRenovateのルールが含まれる
6. `v<次>`ブランチをロックする（削除しない）

## C. 正式版の公開後の整理

Issueに記載された公開の結果と、lock file maintenanceが停止していることを確認し、次を実行する。

1. `SECURITY.md`の旧系列の行に、サポートの終了日を記載する（`release-automation classify`が出力する日付）
2. npmのdist-tagを確認する。旧系列の次の公開で`v<旧>`が付くことと、`latest`が新しいメジャーバージョンを指していることを確認する
3. 「3. 系列名を記載している場所」に挙げた場所のうち、残っているものを修正する

後継のメジャーの正式版の公開日は`v<次>.0.0`のタグから取得できるので、系列定義ファイルの旧系列に`successorStable`（公開日を指定するプロパティ）を記載しない。

## D. 旧系列の終了

**終了日より前に、系列を終了させるPRのマージや設定の変更をしない**。PRの準備はしてよい。

終了日以降に、終了する系列について次を実行する。

1. 系列定義ファイルから系列を削除する
2. Renovateの`baseBranchPatterns`と、旧系列のルールから、系列のブランチを削除する
3. ワークフローの`branches:`から、系列のブランチを削除する
4. `SECURITY.md`の系列の行を「End of life」に変更する
5. 系列のブランチをロックする（ブランチもタグも削除しない。`references/rulesets.md`の「系列でないブランチのロック」を参照）
6. Rulesetの`approvals`の対象と、Environmentの`release`のDeployment branchesから、系列のブランチを削除する
7. 系列の`release-blocker`のIssueと、脆弱性の監査のIssue（`Vulnerable dependencies on v<旧>`）に、系列が終了したことを記載してクローズする

# 3. 系列名を記載している場所

- `.github/release-lines.json`
- `.github/renovate.json`（`baseBranchPatterns`、旧系列のルール）
- `.github/workflows/*.yml`の`branches:`（`test.yml`、`full-ci.yml`、`verify-release-pr.yml`、`publish.yml`）
- `SECURITY.md`
- `CLAUDE.md`の「ブランチ構成」と、各スキル（`git`、`pr`、`merged`、`impl`、`npm-publish`）のブランチ名の記述
- GitHubのRuleset（ブランチごとのRulesetと、`approvals`の対象）と、EnvironmentのDeployment branches
- GitHubのIssueのラベル`v<番号>`（次メジャー系列の開始時に作成し、系列の状態が変わるたびに説明と色を変更する。終了した系列のラベルは削除しない。`/repo-setup`の`references/labels.md`を参照）

`release-automation lines-check`は、最初の4つを、そのブランチにあるファイルで検査する。系列のブランチが複数ある場合は、それぞれのブランチのファイルを修正する。`branches:`に不足している系列を検出するのは`test.yml`だけなので、ほかのワークフローと残りの場所は個別に確認する。

# 4. 検証

- [ ] `release-automation classify`のエラーが0件で、系列が意図どおりになっている
- [ ] `release-automation lines-check`のエラーが0件
- [ ] 各系列のブランチへのPRで、`ci-ok`と`full-ci-ok`が実行される
- [ ] 次回のNightlyで、全系列のFull CIが起動するか、結果が再利用される
- [ ] 次回のRenovateの実行で、Dependency Dashboardの対象のブランチが系列と一致する

すべて満たすまで、Issueをクローズしない。
