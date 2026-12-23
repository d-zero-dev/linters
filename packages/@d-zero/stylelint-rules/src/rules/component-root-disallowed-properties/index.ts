import type { Container, Rule } from 'postcss';
import type { Node, Selector } from 'postcss-selector-parser';
import type { PostcssResult } from 'stylelint';

import path from 'node:path';

import selectorParser from 'postcss-selector-parser';
import stylelint from 'stylelint';

import {
	isAnyOfPseudoClass,
	isGroupingAtRule,
	parseSelectors,
} from '../../utils/component-selectors.js';
import { createRule } from '../../utils/create-rule.js';

// 禁止プロパティのリスト
// string: プロパティ名のみ（例: 'width', 'margin'）
// { [propName: string]: string }: プロパティ名と値のペア（例: { position: 'absolute' }）
const DISALLOWED_PROPERTIES: (string | { [propName: string]: string })[] = [
	'width',
	'inline-size',
	'margin',
	'margin-top',
	'margin-right',
	'margin-bottom',
	'margin-left',
	'margin-block',
	'margin-inline',
	'margin-block-start',
	'margin-block-end',
	'margin-inline-start',
	'margin-inline-end',
	'height',
	'block-size',
	'inset',
	'inset-block',
	'inset-inline',
	'top',
	'right',
	'bottom',
	'left',
	'justify-self',
	'align-self',
	'place-self',
	'flex',
	'flex-grow',
	'flex-shrink',
	'flex-basis',
	'grid-area',
	'float',
	'clear',
	{ position: 'absolute' },
	{ position: 'fixed' },
	{ position: 'sticky' },
];

/**
 * プロパティが禁止されているかチェック
 * @param prop
 */
function isDisallowedProperty(prop: string): boolean {
	const normalizedProp = prop.toLowerCase();
	return DISALLOWED_PROPERTIES.some((item) => {
		if (typeof item === 'string') {
			return item === normalizedProp;
		}
		return false;
	});
}

/**
 * プロパティと値の組み合わせが禁止されているかチェック
 * @param prop
 * @param value
 */
function isDisallowedPropertyValue(prop: string, value: string): boolean {
	const normalizedProp = prop.toLowerCase();
	const normalizedValue = value.toLowerCase().trim();
	return DISALLOWED_PROPERTIES.some((item) => {
		if (typeof item === 'object') {
			return (
				normalizedProp in item && item[normalizedProp]?.toLowerCase() === normalizedValue
			);
		}
		return false;
	});
}

/**
 * セレクタの指定先（最後の結合子より後ろ）が `matches` のノードを持ち、疑似要素でないかを判定。
 * `:is()` と `:where()` は、引数のどれかの指定先が当てはまればよい
 * @param selector
 * @param matches
 */
function isSubject(selector: Selector, matches: (node: Node) => boolean): boolean {
	const lastCombinator = selector.nodes
		.map((node) => node.type)
		.lastIndexOf('combinator');
	const subject = selector.nodes.slice(lastCombinator + 1);
	return (
		subject.some(
			(node) =>
				matches(node) ||
				(isAnyOfPseudoClass(node) &&
					node.nodes.some((argument) => isSubject(argument, matches))),
		) && !subject.some((node) => selectorParser.isPseudoElement(node))
	);
}

/**
 * ルールがコンポーネントルートを指定しているかを判定
 * @param rule
 * @param basename
 * @param isParentRoot - 親のルールがコンポーネントルートを指定しているか（`&` の指す先）
 * @param result - 解析できないセレクタの報告先
 */
function isComponentRoot(
	rule: Rule,
	basename: string,
	isParentRoot: boolean,
	result: PostcssResult,
): boolean {
	// セレクタ一覧のどれかの指定先がルートなら、ルートを指定している
	// __ を含むクラスは子要素なので、ファイル名との完全一致だけを見る
	return (parseSelectors(rule, result) ?? []).some((selector) =>
		isSubject(
			selector,
			(node) =>
				(node.type === 'class' && node.value === basename) ||
				// `&__text` や `&-title` は別のクラス名を組み立てる書き方で、`&` の指す要素ではない
				(isParentRoot && node.type === 'nesting' && node.next()?.type !== 'tag'),
		),
	);
}

type Options = Record<string, never>;

export default createRule<Options>({
	name: 'component-root-disallowed-properties',
	rejected: (property: string) =>
		`コンポーネントルートで "${property}" プロパティは禁止されています`,
	rule: (ruleName, messages) => () => {
		return (root, result) => {
			const fileName = root.source?.input.file;

			if (!fileName) {
				return;
			}

			const basename = path.basename(fileName, path.extname(fileName));

			/**
			 * コンポーネントルートを指定する宣言をチェックする関数
			 * @param container
			 * @param isRoot - 直下の宣言と `&` がコンポーネントルートを指定するか
			 */
			const checkDeclarations = (container: Container, isRoot: boolean) => {
				for (const node of container.nodes ?? []) {
					// ルートでないルールの中にも `.wrapper { & .button {} }` のようにルートを指定できる
					if (node.type === 'rule') {
						checkDeclarations(node, isComponentRoot(node, basename, isRoot, result));
					} else if (isGroupingAtRule(node)) {
						checkDeclarations(node, isRoot);
					} else if (isRoot && node.type === 'decl') {
						const prop = node.prop;
						const value = node.value;

						// プロパティと値の組み合わせが禁止されているかチェック
						if (isDisallowedPropertyValue(prop, value)) {
							const normalizedValue = value.toLowerCase().trim();
							stylelint.utils.report({
								result,
								ruleName,
								message: messages.rejected(`${prop}: ${normalizedValue}`),
								node,
							});
							continue;
						}

						// その他の禁止プロパティのチェック
						if (isDisallowedProperty(prop)) {
							stylelint.utils.report({
								result,
								ruleName,
								message: messages.rejected(prop),
								node,
							});
						}
					}
				}
			};

			checkDeclarations(root, false);
		};
	},
});
