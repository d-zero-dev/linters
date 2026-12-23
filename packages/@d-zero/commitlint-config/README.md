# `@d-zero/commitlint-config`

## 個別インストール

```sh
npm install -D @d-zero/commitlint-config
```

## 使い方

`.commitlintrc`を作成し、設定を読み込みエクスポートします。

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

[Husky](https://typicode.github.io/husky/)に対応する場合、以下の内容で`.husky/commit-msg`ファイルを作成します。

```sh
#!/bin/sh
npm run commitlint --edit "$1"
```
