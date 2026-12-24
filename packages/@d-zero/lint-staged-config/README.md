# `@d-zero/lint-staged-config`

## インストール

```sh
npm install -D @d-zero/lint-staged-config
```

## 使い方

`lint-staged.config.mjs`を作成し、`@d-zero/lint-staged-config`から読み込んだ関数で設定を生成して、エクスポートします。

```js
import lintStagedConfigGenerator from '@d-zero/lint-staged-config';
export default lintStagedConfigGenerator();
```

### 拡張

プロジェクトに合わせて設定を追加します。

```js
import path from 'node:path';

import lintStagedConfigGenerator, { defaultMapping } from '@d-zero/lint-staged-config';
export default lintStagedConfigGenerator(
	{
		ignore: [
			path.resolve(process.cwd(), 'dist', '**', '*'),
			// 例: `CHANGELOG.md`を`textlint`の対象から除外する
			{ textlint: 'CHANGELOG.md' },
		],
	},
	{
		...defaultMapping,
		// 例: PHPファイルに対して`markuplint`、`prettier`、`cspell`を実行する
		php: ['markuplint', 'prettier', 'cspell'],
	},
);
```
