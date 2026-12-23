# @d-zero/no-sass-syntax

CSS に残った Sass の書き方を指摘する Stylelint ルールです。ブラウザはこれらの指定を無視するので、残っていると見た目が崩れます。`@d-zero/stylelint-config`では有効になっています。

## 動作

次の書き方を指摘します。

- `$`で始まる変数の宣言と参照（`$gap: 8px`、`gap: $gap`、`@container (width >= $bp)`）
- 括弧・文字列・カスタムプロパティの中に書いた補間（`calc(100% - #{$gap})`）
- `%`で始まるプレースホルダーセレクタ（`%card {}`）

次のものは CSS として正しいので指摘しません。

- 文字列の中の`$`（`content: "$100"`）。ただし、変数を埋め込む`"#{$name}"`は指摘します
- 単語の途中にある`$`（`--y: a$b`）
- 引用符の無い`url()`の途中にある`$`（`url(/a$b.png)`）
- 属性セレクタの`$=`

Sass の at-rule（`@mixin`、`@include`など）と`//`コメントは、Stylelint の標準ルールが指摘します。`gap: #{$gap};`のように、括弧・文字列・カスタムプロパティの外に書いた補間は CSS の構文エラーになります。その場合、そのファイルのほかの検査は行われません。

PostCSS のプラグインで`$`変数を使うプロジェクトでは、このルールを無効にしてください。

```json
{
	"rules": {
		"@d-zero/no-sass-syntax": null
	}
}
```

## 例

```css
/* ❌ NG */
$gap: 8px;

.card {
	gap: $gap;
}

/* ✅ OK */
:root {
	--gap: 8px;
}

.card {
	gap: var(--gap);
}
```
