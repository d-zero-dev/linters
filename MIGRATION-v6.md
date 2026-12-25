# v6 移行ガイド

## Node.js 26

すべての`@d-zero/*`パッケージで、Node.js 26 以上が必要です。プロジェクトの Node.js の指定（`package.json`の`volta`など）を26以上に上げてください。

## Oxlint の導入と ESLint との役割分担

v6 では lint の主軸を Oxlint に切り替えます。Oxlint に実装がない領域は、`@d-zero/eslint-config`で ESLint により検査します（[ESLint の併用](#eslint-の併用)）。

1. `@d-zero/oxlint-config`と`@d-zero/oxlint-plugin`を開発依存に追加します。
2. `oxlint.config.mts`（TypeScript を使わないプロジェクトでは`oxlint.config.mjs`でも可）から共有設定を読み込みます。
3. `oxlint`を lint コマンドとして実行します。

```ts
import config from '@d-zero/oxlint-config';

export default {
	...config,
	jsPlugins: ['@d-zero/oxlint-plugin'],
	rules: {
		...config.rules,
		'@d-zero/no-click-event': 'warn',
	},
};
```

`@d-zero/no-click-event`は JavaScript、TypeScript、JSX、TSX の click event handler を検出します。Vue テンプレートの`@click`と`v-on:click`は v6 から検出しません。

### ESLint の併用

`@d-zero/eslint-config`は Oxlint に実装がない領域（regexp・jsdoc の主要チェック・`eslint-plugin-unicorn`の recommended のうち Oxlint にないルール・`import-x/no-extraneous-dependencies`・`import-x/order`・`no-restricted-syntax`・`no-dupe-args`/`no-octal`/`no-redeclare`/`no-undef`/`no-useless-assignment`/`preserve-caught-error`）だけを検査します。TypeScript ファイルは対象外です（Oxlint が検査します）。

```js
import dz from '@d-zero/eslint-config';

export default [...dz.configs.base];
```

DOM/Vue/React 向けの`@d-zero/no-click-event`ルールは`frontend`構成にのみ含まれます。

```js
import dz from '@d-zero/eslint-config';

export default [...dz.configs.frontend];
```

#### 違反を抑制するコメント

Oxlint が検査するルールの`eslint-disable`コメントは、`oxlint-disable`に書き換えてください。`eslint-disable`のままでも Oxlint は従いますが、`eslint-plugin-unicorn`から消えた旧名（`unicorn/no-array-for-each`など）を書いていると、ESLint が「ルールの定義がない」というエラーを出します。

```js
// oxlint-disable-next-line no-console
console.log('');
```

ESLint は、Oxlint だけが検査するルールの抑制コメントを「使われていない」とみなします。`--fix`で消えないように、`@d-zero/eslint-config`は使われていない抑制コメントの報告を止めています。

## ESLint 10

`@d-zero/eslint-config`は ESLint 10 と`eslint-plugin-unicorn` 81 を使います。ESLint 自体の変更は[上流の移行ガイド](https://eslint.org/docs/latest/use/migrate-to-10.0.0)を参照してください。このパッケージを使う側に関わる変更は次のとおりです。

- **ESLint 10 の recommended に入った`no-useless-assignment`と`preserve-caught-error`が有効になります**。`catch`した例外から別の例外を投げるときは、`new Error(message, { cause: error })`のように`cause`を渡してください
- **`eslint-plugin-unicorn`の recommended に入った200以上のルールが有効になります**（Oxlint が検査するものは除きます）。多くは`eslint --fix`で直せます。指摘が多いルールや、v5 と扱いが変わるルールは次のとおりです
  - `unicorn/name-replacements`: `args`や`dir`のような略語を、変数名とファイル名に使わない。`props.js`のようなファイル名もエラーになり、`eslint --fix`では直りません。ファイル名を検査しないときは、`checkFilenames`オプションを`false`にしてください。[フロントエンドガイドラインが定める略語](https://guidelines.d-zero.co.jp/naming/abbreviation.html)（`btn`や`prev`など）は使えます。v5 で無効にしていた`unicorn/prevent-abbreviations`の後継で、v6 では有効です
  - `unicorn/consistent-boolean-name`: 真偽値の名前を`is`や`has`などで始める
  - `unicorn/no-magic-escape-sequences`: 文字列に直接書いた`\u001B`のようなエスケープを、名前付きの定数にする
  - `unicorn/no-process-exit`: `process.exit()`を使わない。v5 では無効でした
- **`eslint --fix`が動作を変えることがあります**。直したあとの差分を確認してください
  - `unicorn/prefer-https`: `http://`で始まる URL を`https://`に変えます。接続先が HTTPS に対応していることを確かめてください
  - `unicorn/prefer-promise-try`、`unicorn/prefer-dom-node-html-methods`、`unicorn/prefer-group-by`: `Promise.try()`、`getHTML()`、`Object.groupBy()`に書き換えます。[フロントエンドガイドラインの対応ブラウザ](https://guidelines.d-zero.co.jp/browsers.html)より古いブラウザに対応するプロジェクトでは、無効にしてください
- **`eslint-plugin-unicorn`の recommended のうち、次のルールは無効です**
  - `unicorn/no-this-outside-of-class`: jQuery や`addEventListener`のイベントハンドラーで使う`this`もエラーにするため
  - `unicorn/no-asterisk-prefix-in-documentation-comments`と`unicorn/single-line-block-comment-style`: JSDoc の行頭の`*`を消し、エディターのホバー表示で字下げが失われるため
  - `unicorn/consistent-class-member-order`: クラスのメンバーの順を検査しないため
  - `unicorn/prefer-escaped-irregular-whitespace`: 日本語の文章で使う全角スペースもエラーにし、`eslint --fix`でエスケープに書き換えるため
  - `unicorn/prefer-iterator-zip`: `Iterator.zip()`が Node.js 26 にないため
  - `unicorn/number-literal-case`（`@d-zero/oxlint-config`でも無効）: 既定で16進数の数字の大文字を要求し、oxfmtが小文字に整形した数字をエラーにするため
- **クラスのメンバーの順を検査しなくなりました**。`sort-class-members`は廃止しました。`eslint --fix`がフィールドを並べ替え、ほかのフィールドを使う初期化が壊れることがあったためです。自分の設定で`sort-class-members/sort-class-members`を指定している場合は、削除するか、`eslint-plugin-sort-class-members`を開発依存と設定に追加してください
- **`eslint-plugin-eslint-comments`を`@eslint-community/eslint-plugin-eslint-comments` 4 に置き換えました**。ルール名の接頭辞は`comments/`のままです

合わないルールは、自分の設定で個別に無効にしてください。

```js
import dz from '@d-zero/eslint-config';

export default [
	...dz.configs.base,
	{
		rules: {
			'unicorn/name-replacements': 0,
		},
	},
];
```

## commitlint

`@d-zero/commitlint-config`は、`package.json`の`config.cz-customizable.config`に書いたパスを、`cz-customizable`と同じくプロジェクトの`package.json`の場所から読み込みます。

- **`./cz.config.cjs`のような相対パスの設定が効くようになりました**。これまでは読み込まれず、独自の type が無視されていました。設定にない type のコミットは、v6 からエラーになります
- **設定を読み込めないときはエラーになります**。これまでは設定がないものとして扱っていました

## Formatter

JS、TS、JSON、CSS、HTML、Markdown、YAML は oxfmt を使用します。Pug と Astro は Prettier を継続使用します。Pug 対応は v7 で廃止予定です。

CI では`yarn lint:check`を使います。このコマンドはファイルを書き換えず、違反があれば失敗します。ローカルでの自動修正は`yarn lint:fix`を使います。

oxfmt のフォーマットルールはこのリポジトリの`.oxfmtrc.json`にのみ定義しており、`@d-zero/oxfmt-config`のような配布パッケージは現時点で提供していません。他リポジトリで同じルールを再現したい場合は`.oxfmtrc.json`の内容を手動で複製してください。

## lint-staged

`@d-zero/lint-staged-config`の拡張子別コマンドマッピングを Oxlint/oxfmt ベースに変更しました。pre-commit 時の挙動が変わるため、`lint-staged.config.js`を差し替えるだけのプロジェクトでも影響を受けます。

| 拡張子                                      | v5 まで                                            | v6 から                                                                |
| ------------------------------------------- | -------------------------------------------------- | ---------------------------------------------------------------------- |
| `js` / `ts` / `cjs` / `mjs` / `cts` / `mts` | `eslint --fix` + `prettier --write`                | `oxlint --fix` + `oxfmt --write`                                       |
| `jsx` / `tsx` / `vue` / `svelte`            | `eslint --fix` + `markuplint` + `prettier --write` | `oxlint --fix` + `markuplint --no-allow-warnings` + `oxfmt --write`    |
| `astro`                                     | `eslint --fix` + `markuplint` + `prettier --write` | `oxlint --fix` + `markuplint --no-allow-warnings` + `prettier --write` |
| `css`                                       | `stylelint --fix` + `prettier --write`             | `stylelint --fix` + `oxfmt --write`                                    |
| `scss`                                      | `stylelint --fix` + `prettier --write`             | 対応なし（[Sass 対応の廃止](#stylelint-18-と-sass-対応の廃止)）        |
| `html`                                      | `markuplint` + `prettier --write`                  | `markuplint --no-allow-warnings` + `oxfmt --write`                     |
| `json` / `yaml` / `yml`                     | `prettier --write`                                 | `oxfmt --write`                                                        |
| `md` / `mdx`                                | `prettier --write` + `textlint`                    | `oxfmt --write` + `textlint`                                           |
| `pug`                                       | `markuplint` + `prettier --write`                  | `markuplint --no-allow-warnings` + `prettier --write`                  |

詳細な対応表は[`packages/@d-zero/lint-staged-config/src/default-mapping.ts`](./packages/@d-zero/lint-staged-config/src/default-mapping.ts)を参照してください。

`markuplint`には`--no-allow-warnings`が付きます。Markuplint v5 は警告だけなら終了コード0で終わるため、v5 まで（Markuplint v4）と同じく警告でもコミットを止めます。旧ルール名を使っている設定は、Markuplint v5 が出す非推奨の警告でもコミットが止まるので、次節の対応表で書き換えてください。

`oxlint`と`oxfmt`には`--no-error-on-unmatched-pattern`が付きます（表では省略しています）。渡されたファイルがすべて除外対象のとき、ESLint と Prettier は成功で終わりますが、Oxlint と oxfmt はエラーで終わるためです。Oxlint は、このオプションが使える 1.60.0 以上にしてください。

Markuplint はパーサーが設定されていない拡張子のファイルを黙って飛ばします。`.pug`/`.jsx`/`.tsx`/`.vue`/`.svelte`/`.astro`を検査するには、Markuplint の設定で対応するパーサーを読み込んでください（[`@d-zero/lint-staged-config`の README](./packages/@d-zero/lint-staged-config/README.md#markuplint)）。

## Markuplint v5

`@d-zero/markuplint-config`は Markuplint v5 を使います。Markuplint 自体の変更は[上流の移行ガイド](https://markuplint.dev/docs/migration/v4-to-v5)を参照してください。このパッケージを使う側に関わる変更は次のとおりです。

- **Pug は既定の設定から外れました**。`.pug`を検査するには`@d-zero/markuplint-config/pug`を extends し、`@markuplint/pug-parser`を開発依存に追加してください。追加しないと`.pug`は黙って飛ばされます
- **JSX/TSX 用の`@d-zero/markuplint-config/jsx`を追加しました**。`@markuplint/jsx-parser`と`@markuplint/react-spec`を開発依存に追加して extends します。TypeScript 7 のプロジェクトでは追加の設定が要ります（[README](./packages/@d-zero/markuplint-config/README.md#jsx--react)）
- **D-ZERO 独自ルールは`d-zero/`で始まる名前付きルールになりました**。違反の出力にこの名前が表示され、`rules`で`"d-zero/button-require-command": false`のように個別に無効化できます。出力順も変わります
- **`markuplint:compat`を追加しました**。browserslist の設定があるプロジェクトでは、対象ブラウザーが対応していない機能を警告します
- **`no-ineffective-attr`と`no-duplicate-dt`は引き続き有効です**（Markuplint v5 のプリセットからは外れました）
- **`require-h1`などの severity が`error`から`warning`に下がりました**（[一覧](https://markuplint.dev/docs/migration/v4-to-v5/rules/rule-names#severity-changes)）
- **`heading-levels-match-aria`が加わりました**。`<h2 aria-level="3">`のように、見出しのレベルと`aria-level`が食い違うと警告します（Markuplint 5.8 以降のプリセットのルールです）
- **`markuplint -c <file>`は指定したファイルだけを読みます**。v4 は`.markuplintrc`も合わせて読んでいました

設定で旧ルール名を使っている場合は書き換えてください。Markuplint v5 の間は旧名も動きますが、非推奨の警告が出ます。旧名は Markuplint の次のメジャーバージョン（Markuplint v6）で削除されます。

| 旧ルール名            | 新ルール名                                                                                                        |
| --------------------- | ----------------------------------------------------------------------------------------------------------------- |
| `character-reference` | `no-unescaped-char`、`no-malformed-character-reference`                                                           |
| `required-attr`       | `require-attr`                                                                                                    |
| `invalid-attr`        | `no-unknown-attr`、`no-disallowed-attr`、`no-invalid-attr-value`、`no-restricted-attr`（`disallowAttrs`の移行先） |
| `disallowed-element`  | `no-restricted-element`                                                                                           |

ほかの改名は[上流の対応表](https://markuplint.dev/docs/migration/v4-to-v5/rules/rule-names)を参照してください。

## Stylelint 18 と Sass 対応の廃止

`@d-zero/stylelint-config`と`@d-zero/stylelint-rules`は Stylelint 18 を使います。Stylelint 自体の変更は[上流の移行ガイド](https://github.com/stylelint/stylelint/blob/18.2.0/docs/migration-guide/to-18.md)を参照してください。このパッケージを使う側に関わる変更は次のとおりです。

- **Sass（`.scss`/`.sass`）の対応を廃止しました**。Stylelint に`.scss`を渡すと CSS として解析します。`@mixin`などの Sass の at-rule、セレクタや at-rule の条件に書いた`#{}`、`//`コメントは、構文エラーか違反（`no-invalid-double-slash-comments`など）になります。`$`変数の宣言と参照、括弧・文字列・カスタムプロパティの中の`#{}`、`%`で始まるプレースホルダーセレクタは、`@d-zero/no-sass-syntax`が指摘します。`gap: #{$gap};`のようにそれ以外の場所に書いた`#{}`は構文エラーになり、そのファイルのほかの検査は行われません。一方、`@d-zero/lint-staged-config`は`.scss`を対象にしないので、コミット時には`.scss`を検査しません
- **次のものを削除しました**: `@d-zero/stylelint-config/scss`、`postcss-scss`と`stylelint-scss`への依存、`@d-zero/csstree-scss-syntax`パッケージ、`@d-zero/lint-staged-config`の`scss`の対応付け、`@d-zero/component`の`allowMultipleSelectors`オプション（指定しても無視します）、`@d-zero/component`と`@d-zero/component-root-disallowed-properties`の`_`付きパーシャル名の扱い、`@d-zero/cspell-config`の CSS 用の単語リスト（フォント名など）を`.scss`に適用する指定
- **`@d-zero/component`は、拡張子によらず`.css`と同じ判定をします**。`.css`以外でも、複数のルールと`ファイル名__`で始まるクラス名を許可します
- **`@d-zero/component`と`@d-zero/component-root-disallowed-properties`の検査範囲が広がりました**。セレクタ一覧の先頭だけでなく全体を見ます。`:is()`と`:where()`の引数も見ます。`@media`・`@supports`・`@container`・`@layer`・`@starting-style`の中も検査します。`@d-zero/component-root-disallowed-properties`は、入れ子で書いたルートの指定（`.button { &.is-active {} }`）も検査します。一方、`@d-zero/component-root-disallowed-properties`は、子要素を指定するセレクタ（`.button .button__text`）と疑似要素を指定するセレクタ（`.button::before`）を指摘しなくなりました。解析できないセレクタは、解析エラーとして報告します
- **`@d-zero/no-sass-syntax`を追加しました**。`@d-zero/stylelint-config`で有効です。PostCSS のプラグインで`$`変数を使っている場合も指摘するので、使い続けるときは`"@d-zero/no-sass-syntax": null`で無効にしてください
- **CSS の検査が増えました**。`declaration-property-value-no-unknown`が、`var()`を宣言された値に置き換えて検査するようになりました（`:root { --foo: red; }`があると`top: var(--foo);`は違反になります）。また`stylelint-config-recommended` 19 により、`at-charset-rule-no-invalid`、`selector-no-deprecated`、`selector-no-invalid`、`selector-no-unmatchable`、`value-no-invalid`が有効になります。`value-no-invalid`は、解析できない値と不正な計算式の検査を`declaration-property-value-no-unknown`から引き継いだルールです
- **`declaration-block-single-line-max-declarations`を削除しました**（Stylelint 18 で廃止されたルールです）。自分の設定で指定している場合は削除してください
- **`stylelint-config-standard`を依存から外しました**。自分の設定で読み込んでいる場合は、開発依存に追加してください

## TypeScript

このリポジトリは TypeScript 6 系を使用しています。`@d-zero/markuplint-config/jsx`が使う`@markuplint/jsx-parser`が TypeScript 6 以下（`>=4.8.4 <6.1.0`）を必要とし、TypeScript 7 では読み込めないためです。

TypeScript 7 のプロジェクトで`@d-zero/markuplint-config/jsx`を使う場合は、[README の手順](./packages/@d-zero/markuplint-config/README.md#jsx--react)で TypeScript 6 を補ってください。
