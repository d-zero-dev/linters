# `@d-zero/textlint-config`

## インストール

```sh
npm install -D @d-zero/textlint-config
```

## 使い方

`.textlintrc.js`を作成し、設定を読み込んでエクスポートします。

```js
module.exports = {
	...require('@d-zero/textlint-config'),
};
```

### 拡張

プロジェクトに合わせて設定を追加します。

```js
module.exports = {
	...require('@d-zero/textlint-config'),
	rules: {
		// 例: `no-todo`ルールを無効にする
		'no-todo': false,
	},
};
```

### 表記の統一

`textlint-rule-prh`が依存に含まれているので、追加でインストールしなくても`prh`ルールを設定できます。

```js
const config = require('@d-zero/textlint-config');

module.exports = {
	...config,
	rules: {
		...config.rules,
		prh: {
			rulePaths: ['./prh.yaml'],
		},
	},
};
```
