# ディーゼロ開発環境のリンター・フォーマッター

## パッケージ

### リンターとフォーマッターの設定

| パッケージ名                                                           | 内容                                                        |
| ---------------------------------------------------------------------- | ----------------------------------------------------------- |
| [`@d-zero/cspell-config`](./packages/%40d-zero/cspell-config/)         | [CSpell](https://cspell.org/)の設定ファイル                 |
| [`@d-zero/eslint-config`](./packages/%40d-zero/eslint-config/)         | [ESLint](https://eslint.org/)の設定ファイル                 |
| [`@d-zero/markuplint-config`](./packages/%40d-zero/markuplint-config/) | [Markuplint](https://markuplint.dev/)の設定ファイル         |
| [`@d-zero/prettier-config`](./packages/%40d-zero/prettier-config/)     | [Prettier](https://prettier.io/)の設定ファイル              |
| [`@d-zero/pug-lint-config`](./packages/%40d-zero/pug-lint-config/)     | [pug-lint](https://github.com/pugjs/pug-lint)の設定ファイル |
| [`@d-zero/stylelint-config`](./packages/%40d-zero/stylelint-config/)   | [Stylelint](https://stylelint.io/)の設定ファイル            |
| [`@d-zero/textlint-config`](./packages/%40d-zero/textlint-config/)     | [textlint](https://textlint.github.io/)の設定ファイル       |

### ツールとユーティリティ

| パッケージ名                                                             | 内容                                                                           |
| ------------------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| [`@d-zero/lint-staged-config`](./packages/%40d-zero/lint-staged-config/) | [lint-staged](https://github.com/okonet/lint-staged)の設定ファイル             |
| [`@d-zero/commitlint-config`](./packages/%40d-zero/commitlint-config/)   | [commitlint](https://commitlint.js.org/)の設定ファイル                         |
| [`@d-zero/cz-config`](./packages/%40d-zero/cz-config/)                   | [cz-customizable](https://github.com/leoforfree/cz-customizable)の設定ファイル |

### カスタムルールとプラグイン

| パッケージ名                                                               | 内容                                                                                                                                                                                                            |
| -------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [`@d-zero/eslint-plugin`](./packages/%40d-zero/eslint-plugin/)             | [`@d-zero/eslint-config`](./packages/%40d-zero/eslint-config/)に設定されているディーゼロ独自のESLintルール                                                                                                      |
| [`@d-zero/stylelint-rules`](./packages/%40d-zero/stylelint-rules/)         | [`@d-zero/stylelint-config`](./packages/%40d-zero/stylelint-config/)に設定されているディーゼロ独自のStylelintルール                                                                                             |
| [`@d-zero/csstree-scss-syntax`](./packages/%40d-zero/csstree-scss-syntax/) | [`@d-zero/stylelint-rules`](./packages/%40d-zero/stylelint-rules/)内で使用されている[CSSTree](https://github.com/csstree/csstree)用の[SCSS](https://sass-lang.com/documentation/syntax/#scss)パーサープラグイン |

---

## メンテナンス環境

- [Node.js](https://nodejs.org/)と[Yarn](https://yarnpkg.com/)のバージョンは、[Volta](https://volta.sh/)で管理しています。
  - どちらのバージョンも[`package.json`](./package.json)に記載しています。
  - これらのバージョンは[Renovate](https://www.mend.io/renovate/)によってアップデートされます。
- [Commitizen](https://github.com/commitizen/cz-cli)を利用してコミットメッセージを作ります。メッセージは[commitlint](https://commitlint.js.org/)によってチェックされます。
- [actionlint](https://github.com/rhysd/actionlint)によってGitHub Actionsの設定ファイルを検証しています。

### メンテナンス用コマンド

| コマンド     | 内容                                                                                     |
| ------------ | ---------------------------------------------------------------------------------------- |
| `yarn build` | 各パッケージをビルドします                                                               |
| `yarn lint`  | リポジトリ内のファイルのリント、自動フォーマット、型チェック、スペルチェックを実行します |
| `yarn test`  | Vitestでテストを実行します                                                               |
| `yarn co`    | CommitizenでGitのコミットを作成します                                                    |

---

## GitHub Actions

### [Test](https://github.com/d-zero-dev/linters/actions/workflows/test.yml)

---

## Dependabot

依存パッケージの脆弱性を検知する機能を導入しています。

[Dependabot alerts](https://github.com/d-zero-dev/linters/security/dependabot)の一覧から対象のパッケージと深刻度を確認します。

脆弱性のあるパッケージがどのパッケージから依存されているかは、次のコマンドで確認できます。

```sh
yarn why <package_name>
```

依存関係を確認してから対応方法を検討し、必要があれば対象のパッケージをアップデートしてください。

次のどれかに当てはまる場合は、「**Dismiss alert**」から当てはまる理由を選んで、アラートを閉じてください。

- A fix has already been started（すでに修正を始めている）
- No bandwidth to fix this（修正する余裕がない）
- Risk is tolerable to this project（リスクが許容範囲に収まる）
- This alert is inaccurate or incorrect（アラートが不正確）
- Vulnerable code is not actually used（脆弱性のあるコードが実際には使用されない）
