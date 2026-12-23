# `@d-zero/markuplint-config`

ディーゼロ用のMarkuplintの設定です。アクセシブルで保守しやすいHTMLを書くためのルールを提供します。

## インストール

```sh
npm install -D @d-zero/markuplint-config
```

## 使い方

`.markuplintrc`を作成し、[`extends`](https://markuplint.dev/ja/docs/configuration/properties#extends)で`@d-zero/markuplint-config`を読み込みます。

```json
{
	"extends": ["@d-zero/markuplint-config"]
}
```

## 含まれるルール

この設定には、次のディーゼロ独自のルールが含まれています。

### 1. 禁止する要素と必須の属性

- `br`要素を禁止します。代わりにCSSでスタイルを調整してください
- `img`要素には`alt`属性が必須です。アクセシビリティを確保するためです
- `a`要素には`href`属性が必須です。リンクであることを明確にするためです

### 2. `button`要素でのInvoker Commands APIの使用

- `type="button"`の`button`要素には、`command`属性が必須です
  - Invoker Commands APIを使用して、宣言的にUIを実装することを推奨します
  - `role`属性を持つボタンと、フォームで使用するボタン（`type="submit"`、`type="reset"`、`type`属性なし）は例外です
- `popovertarget`属性を持つボタンは、Invoker Commands APIに移行することを推奨します
  - 代わりに`commandfor`属性と`command`属性を使用してください
  - `popovertarget`属性は、将来的に非推奨になる予定です（[Open UIのInvoker Commandsの提案文書](https://open-ui.org/components/invokers.explainer/)を参照）

詳細は、コーディングガイドラインの[インタラクションの実装](https://guidelines.d-zero.co.jp/html/interactions.html)を参照してください。

### 3. ファイル名の命名規則

- 画像とメディアのファイル名は、小文字のケバブケース（ハイフン区切り）にしてください
  - `img`、`video`、`audio`、`source`要素の`src`属性と`poster`属性が対象です
  - 大文字、スペース、アンダースコアは使用できません

### 4. 無効な属性値

- `a`要素の`href`属性で、`javascript:`スキームを禁止します。代わりに`button`要素を使用してください

### 5. 特殊な属性の許可

- `html`要素の`prefix`属性を許可します。Open Graph Protocolで使用するためです

## 拡張

プロジェクトに合わせて設定を追加します。

```json
{
	"extends": ["@d-zero/markuplint-config"],
	"rules": {
		// 例: クラス名の命名規則を変更する
		"class-naming": {
			"value": "/^c-(?<ComponentName>[a-z][a-z0-9]*(?:-[a-z0-9]+)*)$/"
		}
	}
}
```

`class-naming`の設定を変更する場合、上書きがやや冗長になるので、専用の関数を使って許可するクラスを追加します。

```js
import { extendsConfig } from '@d-zero/markuplint-config';

export default extendsConfig({
	// 通常のクラス命名規則に加えて、Splideのクラス名も許可する
	classNaming: ['/^splide(?:__[a-z]+)?$/'],
});

// または、以下のように書くこともできます

export default {
	...extendsConfig({
		// 通常のクラス命名規則に加えて、Splideのクラス名も許可する
		classNaming: ['/^splide(?:__[a-z]+)?$/'],
	}),
	// ほかの設定
	rules: {
		'character-reference': false,
	},
};
```
