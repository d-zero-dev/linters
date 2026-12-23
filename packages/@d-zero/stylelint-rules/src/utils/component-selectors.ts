import type { AtRule, ChildNode, Container, Rule } from 'postcss';
import type { Node, Pseudo, Selector } from 'postcss-selector-parser';
import type { PostcssResult } from 'stylelint';

import selectorParser from 'postcss-selector-parser';

// Their rules select the same elements as rules outside, only under a condition or in a layer.
// Not listed: `@keyframes`, whose "selectors" are offsets, and `@scope`, whose selectors are
// relative to the scope root in the same way nested rules are relative to their parent
const GROUPING_AT_RULES = new Set([
	'container',
	'layer',
	'media',
	'starting-style',
	'supports',
]);

/**
 * Whether the rules inside the node are checked as if they were written outside it
 * @param node
 */
export function isGroupingAtRule(node: ChildNode): node is AtRule {
	return node.type === 'atrule' && GROUPING_AT_RULES.has(node.name.toLowerCase());
}

/**
 * Collects the top-level rules, including those inside grouping at-rules
 * @param container
 */
export function getUnnestedRules(container: Container): Rule[] {
	return (container.nodes ?? []).flatMap((node) => {
		if (node.type === 'rule') {
			return [node];
		}
		return isGroupingAtRule(node) ? getUnnestedRules(node) : [];
	});
}

/**
 * Whether the node is `:is()` or `:where()`, which select what any one of their arguments selects
 * @param node
 */
export function isAnyOfPseudoClass(node: Node): node is Pseudo {
	return node.type === 'pseudo' && /^:(?:is|where)$/i.test(node.value ?? '');
}

/**
 * Splits the selector list of a rule. One that cannot be parsed (with a `//` comment ahead of
 * it, for instance) is reported the way Stylelint's own rules report it, instead of failing the
 * whole lint run
 * @param rule
 * @param result
 */
export function parseSelectors(
	rule: Rule,
	result: PostcssResult,
): Selector[] | undefined {
	try {
		return selectorParser().astSync(rule.selector).nodes;
	} catch (error) {
		// `stylelintType` puts the warning among Stylelint's parse errors. PostCSS does not type it
		const options = { node: rule, stylelintType: 'parseError' };
		result.warn(`Cannot parse selector (${String(error)})`, options);
		return undefined;
	}
}
