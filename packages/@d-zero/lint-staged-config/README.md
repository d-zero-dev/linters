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

### Oxlint と oxfmt

`oxlint`と`oxfmt`は`--no-error-on-unmatched-pattern`付きで実行し、除外したファイルだけのコミットでも止めません。Oxlint は、このオプションが使える 1.60.0 以上にしてください。

### Markuplint

Markuplint v5 を前提に、`markuplint`は`--no-allow-warnings`付きで実行し、警告（`warning`）でもコミットを止めます。コマンドの文字列は変更できないため、警告で止めたくない場合は、該当するルールの severity をMarkuplintの設定で変えてください。

Markuplintは、パーサーが設定されていない拡張子のファイルを**エラーにせず黙って飛ばします**。既定のマッピングは`.pug`/`.jsx`/`.tsx`/`.vue`/`.svelte`/`.astro`も`markuplint`に渡すため、これらを検査するにはMarkuplintの設定で対応するパーサーを読み込んでください。表のパッケージは`@d-zero/markuplint-config`の依存に含まれないので、使うものを開発依存に追加します。

| 拡張子          | Markuplintの設定                                                                                   |
| --------------- | -------------------------------------------------------------------------------------------------- |
| `.pug`          | `@markuplint/pug-parser`を追加し`@d-zero/markuplint-config/pug`をextends                           |
| `.jsx` / `.tsx` | `@markuplint/jsx-parser`と`@markuplint/react-spec`を追加し`@d-zero/markuplint-config/jsx`をextends |
| `.vue`          | `@markuplint/vue-parser`と`@markuplint/vue-spec`を設定                                             |
| `.svelte`       | `@markuplint/svelte-parser`と`@markuplint/svelte-spec`を設定                                       |
| `.astro`        | `@markuplint/astro-parser`を設定                                                                   |

### 拡張

第2引数は、既定の対応表を丸ごと置き換えます。拡張子を足すときは`defaultMapping`を展開してください。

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
		// 例: `.txt`ファイルに対して`textlint`、`cspell`を実行する
		txt: ['textlint', 'cspell'],
	},
);
```
