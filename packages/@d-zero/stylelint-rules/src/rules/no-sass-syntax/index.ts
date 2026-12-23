import type { Node } from 'postcss';
import type { Node as ValueNode } from 'postcss-value-parser';
import type { PostcssResult } from 'stylelint';

import postcssValueParser from 'postcss-value-parser';
import stylelint from 'stylelint';

import { parseSelectors } from '../../utils/component-selectors.js';
import { createRule } from '../../utils/create-rule.js';

// `$=`（属性セレクタの演算子）や `$100` は、`$` の後ろが名前の先頭文字ではないので当たらない。
// `a$b` のように単語の途中にある `$` は、カスタムプロパティの値としては正しいので除く
const VARIABLE = /(?<![\w\u0080-\uFFFF])\$[-A-Z_a-z\u0080-\uFFFF][-\w\u0080-\uFFFF]*/;

// 文字列の中の `$` は CSS として正しいので（`content: "$100"`）、変数を埋め込む補間だけを対象にする
const INTERPOLATION_IN_STRING = /#\{[^}]*\$[^}]*\}/;

/**
 * 値を構成する1つの要素から、Sass の書き方を探す
 * @param node
 */
function findInValueNode(node: ValueNode): string | undefined {
	if (node.type === 'word') {
		return node.value.includes('#{') ? '#{' : VARIABLE.exec(node.value)?.[0];
	}
	if (node.type === 'string') {
		return INTERPOLATION_IN_STRING.exec(node.value)?.[0];
	}
	// `calc(#{fn()})` の `#{fn` は、関数名として分解される
	if (node.type === 'function' && node.value.includes('#{')) {
		return '#{';
	}
	if (node.type === 'function' && node.value.toLowerCase() === 'url') {
		const [content] = node.nodes;
		// 引用符の無い `url()` では `$` もパスの文字なので、先頭の変数と補間だけを対象にする
		if (content?.type === 'word') {
			const leading = content.value.startsWith('$') ? content.value : '';
			return content.value.includes('#{') ? '#{' : VARIABLE.exec(leading)?.[0];
		}
		return content && findInValueNode(content);
	}
	return undefined;
}

/**
 * 宣言の値や at-rule の条件から、Sass の書き方を探す
 * @param value
 */
function findInValue(value: string): string | undefined {
	let found: string | undefined;
	postcssValueParser(value).walk((node) => {
		found ??= findInValueNode(node);
		// `url()` の中身は、引用符の有無で扱いが変わるので `url()` ごと判定し、中へは降りない
		return !(node.type === 'function' && node.value.toLowerCase() === 'url');
	});
	return found;
}

export default createRule({
	name: 'no-sass-syntax',
	rejected: (found: string) => `Sass の書き方 "${found}" は使えません`,
	rule: (ruleName, messages) => () => {
		return (root, result: PostcssResult) => {
			const report = (node: Node, found: string | undefined) => {
				if (found) {
					stylelint.utils.report({
						result,
						ruleName,
						message: messages.rejected(found),
						node,
						word: found,
					});
				}
			};

			root.walkDecls((decl) => {
				report(decl, decl.prop.startsWith('$') ? decl.prop : findInValue(decl.value));
			});

			root.walkAtRules((atRule) => {
				report(atRule, findInValue(atRule.params));
			});

			root.walkRules((rule) => {
				// 解析できないセレクタの報告を増やさないように、当たりうるセレクタだけを解析する
				if (!rule.selector.includes('%') && !rule.selector.includes('#{')) {
					return;
				}
				let found: string | undefined;
				for (const selector of parseSelectors(rule, result) ?? []) {
					selector.walk((node) => {
						if (node.type === 'tag' && node.value?.startsWith('%')) {
							found ??= node.value;
						} else if (node.type === 'attribute') {
							found ??= INTERPOLATION_IN_STRING.exec(node.value ?? '')?.[0];
						}
					});
				}
				report(rule, found);
			});
		};
	},
});
