import type { Selector } from 'postcss-selector-parser';

import path from 'node:path';

import stylelint from 'stylelint';

import {
	getUnnestedRules,
	isAnyOfPseudoClass,
	parseSelectors,
} from '../../utils/component-selectors.js';
import { createRule } from '../../utils/create-rule.js';

/**
 * セレクタが、完全一致かコンポーネント命名規則（__で始まる）のクラスを持つかを判定。
 * `:is()` と `:where()` は引数のどれに当たる要素も指定するので、すべての引数が持つ必要がある
 * @param selector
 * @param basename
 */
function hasComponentClass(selector: Selector, basename: string): boolean {
	return selector.nodes.some((node) => {
		if (node.type === 'class') {
			return node.value === basename || node.value.startsWith(`${basename}__`);
		}
		return (
			isAnyOfPseudoClass(node) &&
			node.nodes.every((argument) => hasComponentClass(argument, basename))
		);
	});
}

export default createRule({
	name: 'component',
	rule: (ruleName) => () => {
		return (root, result) => {
			const fileName = root.source?.input.file;

			if (!fileName) {
				return;
			}

			const basename = path.basename(fileName, path.extname(fileName));

			const rules = getUnnestedRules(root);

			if (rules.length === 0) {
				stylelint.utils.report({
					result,
					ruleName,
					message: 'コンポーネントが定義されていません',
					node: root,
				});
				return;
			}

			// 全ルールのコンポーネントクラスを検証
			for (const rule of rules) {
				// セレクタ一覧のすべてに、コンポーネントのクラスが要る
				const selectors = parseSelectors(rule, result);
				if (!selectors) {
					continue;
				}
				const hasValidComponentClass = selectors.every((selector) =>
					hasComponentClass(selector, basename),
				);

				if (!hasValidComponentClass) {
					stylelint.utils.report({
						result,
						ruleName,
						message: `クラス名がファイル名と一致しないか、コンポーネント命名規則（${basename}__）で始まっていません`,
						node: rule,
					});
				}
			}
		};
	},
});
