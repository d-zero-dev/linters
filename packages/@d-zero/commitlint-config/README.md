# `@d-zero/commitlint-config`

## インストール

```sh
npm install -D @d-zero/commitlint-config
```

## 使い方

`.commitlintrc`を作成し、`extends`で`@d-zero/commitlint-config`を読み込みます。

```json
{
	"extends": "@d-zero/commitlint-config"
}
```

### Git Hooks

[Husky](https://typicode.github.io/husky/)を使う場合は、次の内容で`.husky/commit-msg`ファイルを作成します。

```sh
#!/bin/sh
npx --no -- commitlint --edit "$1"
```
