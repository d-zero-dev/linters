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

### コミットの type

`package.json`の`config.cz-customizable.config`で[`cz-customizable`](https://github.com/leonardoanalista/cz-customizable)の設定を指定すると、その`types`にある type だけを許可します。パスは`package.json`のあるディレクトリから解決します。設定を読み込めないときはエラーになります。

```json
{
	"config": {
		"cz-customizable": {
			"config": "./node_modules/@d-zero/cz-config"
		}
	}
}
```

### Git Hooks

[Husky](https://typicode.github.io/husky/)を使う場合は、次の内容で`.husky/commit-msg`ファイルを作成します。

```sh
#!/bin/sh
npx --no -- commitlint --edit "$1"
```
