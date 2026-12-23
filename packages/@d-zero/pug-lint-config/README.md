# `@d-zero/pug-lint-config`

## インストール

```sh
npm install -D @d-zero/pug-lint-config
```

## 使い方

`.pug-lintrc`を作成し、[`extends`](https://github.com/pugjs/pug-lint?tab=readme-ov-file#extends)で`@d-zero/pug-lint-config`を読み込みます。

```json
{
	"extends": "@d-zero/pug-lint-config"
}
```

### 拡張

プロジェクトに合わせて設定を追加します。

```json
{
	"extends": "@d-zero/pug-lint-config",
	// 例: Block Expansion構文を禁止する
	"disallowBlockExpansion": true
}
```
