# @d-zero/component-root-disallowed-properties

コンポーネントルート（ファイル名と一致するクラス名を持つCSSのルール）で特定のプロパティを禁止するStylelintルールです。

## 動作

コンポーネントルートで、禁止されているプロパティが使用されていないかをチェックします。

- コンポーネントルートを指定するルールのみをチェック対象とします。セレクタの指定先（最後の結合子より後ろ）が、ファイル名と完全一致するクラス名を持つか、コンポーネントルートを指す`&`の場合です。`.l-main .button`はチェックし、`.button .button__text`はチェックしません
- コンポーネントの子要素（`__element`など）や、その他のルールではチェックしません
- 状態を付けた指定（`:hover`、`.is-active`、属性セレクタ）も、入れ子で書いた指定（`&.is-active`、`.button__wrapper { & .button {} }`）もチェックします
- 指定先が疑似要素（`::before`、`:before`など）のセレクタはチェック対象外です
- セレクタ一覧は、どれか1つがコンポーネントルートを指せばチェックします
- `:is()`と`:where()`は、引数のどれかがコンポーネントルートを指せばチェックします
- `@media`・`@supports`・`@container`・`@layer`・`@starting-style`の中と、コンポーネントルートに入れ子で書いたこれらの中もチェックします。`@scope`と`@keyframes`の中はチェックしません

## 禁止プロパティ

次のプロパティは、コンポーネントルートで使用できません。

### 幅・高さ関連

- `width`、`inline-size`（`min-width`、`max-width`、`min-inline-size`、`max-inline-size`は使用できます）
- `height`、`block-size`（`min-height`、`max-height`、`min-block-size`、`max-block-size`は使用できます）

### マージン関連

- `margin`
- `margin-top`、`margin-right`、`margin-bottom`、`margin-left`
- `margin-block`、`margin-inline`
- `margin-block-start`、`margin-block-end`
- `margin-inline-start`、`margin-inline-end`

### インセット関連

- `inset`
- `inset-block`、`inset-inline`
- `top`、`right`、`bottom`、`left`

### 配置関連

- `position: absolute`、`position: fixed`、`position: sticky`
- `justify-self`、`align-self`、`place-self`

### Flex関連

- `flex`
- `flex-grow`、`flex-shrink`、`flex-basis`

### その他

- `grid-area`
- `float`
- `clear`

## 例

```css
/* button.css */

/* NG: コンポーネントルートでwidthは使用できない */
.button {
	width: 100px;
}

/* OK: min-width、max-width、min-height、max-heightは使用できる */
.button {
	min-width: 100px;
	max-width: 500px;
	min-height: 50px;
	max-height: 200px;
}

/* OK: 子要素では禁止プロパティを使用できる */
.button__text {
	width: 100px;
	margin: 10px;
}

/* NG: コンポーネントルートでmarginは使用できない */
.button {
	margin: 10px;
}

/* NG: コンポーネントルートでposition: absoluteは使用できない */
.button {
	position: absolute;
}

/* OK: position: relativeは使用できる */
.button {
	position: relative;
}
```

```css
/* c-component.css */

/* NG: 疑似クラスでも禁止プロパティは使用できない */
.c-component {
	&:hover {
		position: absolute;
		width: 100px;
	}
}

/* NG: 入れ子で状態を指定しても禁止 */
.c-component {
	&.is-active {
		width: 100px;
	}
}

/* OK: 疑似要素では禁止プロパティを使用できる */
.c-component {
	&::before {
		position: absolute;
		width: 100px;
	}
}
```

## 特別なケース

### c-content-main

`c-content-main`クラスでは、特に`width`と`inline-size`を使用しないでください。幅は、コンポーネントを囲む親要素に指定します。
