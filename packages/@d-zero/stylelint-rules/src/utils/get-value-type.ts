import type { Declaration } from 'postcss';

import * as CSSTree from 'css-tree';
import postcssValueParser from 'postcss-value-parser';

type Syntax<S extends 'Property' | 'Type' | 'Keyword'> = {
	type: S;
	name: string;
};

type PropertyToken = {
	syntax: Syntax<'Property'>;
	match: (PropertyToken | TypeToken | KeywordToken)[];
};

type TypeToken = {
	syntax: Syntax<'Type'>;
	match: (TypeToken | KeywordToken)[] | [ValueToken];
};

type KeywordToken = {
	syntax: Syntax<'Keyword'>;
};

type ValueToken = {
	syntax: null;
};

// @types/css-tree omits `matched`, the match tree the lexer returns
type MatchResult = CSSTree.LexerMatchResult & { matched: PropertyToken | null };

/**
 *
 * @param decl
 */
export function getValueType(decl: Declaration) {
	try {
		return _getValueType(decl.prop, decl.value);
	} catch (error) {
		if (
			error instanceof SyntaxError &&
			'source' in error &&
			error.source === decl.value
		) {
			// css-tree cannot parse the value; reporting that is not this function's job
			return;
		}
		throw error;
	}
}

/**
 *
 * @param prop
 * @param value
 */
function _getValueType(
	prop: string,
	value: string,
):
	| {
			value: postcssValueParser.Node;
			valueType: string | undefined;
	  }[]
	| undefined {
	const valueAst = postcssValueParser(value);
	const valueAstFromCssTree = CSSTree.parse(value, { context: 'value' });
	let cssTreeDecl = CSSTree.lexer.matchProperty(prop, valueAstFromCssTree) as MatchResult;

	if (cssTreeDecl.error?.message === 'Matching for a tree with var() is not supported') {
		value = value.replaceAll(
			/(var\([^)]+\))/g,
			(_, $1) => ' '.repeat($1.length - 1) + '1',
		);
		cssTreeDecl = CSSTree.lexer.matchProperty(prop, value) as MatchResult;
	}

	const values = valueAst.nodes.filter(
		(node) => node.type === 'string' || node.type === 'function' || node.type === 'word',
	);

	const props = cssTreeDecl.matched;
	if (props === null) {
		return undefined;
	}

	const valueTypes = props.match
		// @ts-ignore
		.flatMap((node) => getValueNode(node))
		// @ts-ignore
		.map((node) => node.syntax.name);

	return values.map((value, i) => {
		const valueType = valueTypes[i];

		return {
			value,
			valueType: valueType ?? 'unknown',
		};
	});
}

/**
 *
 * @param node
 */
function getValueNode(
	node: PropertyToken | TypeToken | KeywordToken,
): (TypeToken | KeywordToken)[] {
	if (isProperty(node) || isType(node)) {
		if (node.match[0].syntax === null) {
			return isProperty(node) ? [] : [node];
		}

		if (isType(node) && node.match.length === 1) {
			return [node];
		}

		return node.match.flatMap((child) =>
			child.syntax === null ? [] : getValueNode(child),
		);
	}
	return [node];
}

/**
 *
 * @param node
 */
function isProperty(
	node: PropertyToken | TypeToken | KeywordToken | ValueToken,
): node is PropertyToken {
	return node.syntax?.type === 'Property';
}

/**
 *
 * @param node
 */
function isType(
	node: PropertyToken | TypeToken | KeywordToken | ValueToken,
): node is TypeToken {
	return node.syntax?.type === 'Type';
}
