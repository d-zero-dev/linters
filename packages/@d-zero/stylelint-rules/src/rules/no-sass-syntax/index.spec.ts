import stylelint from 'stylelint';
import { describe, test, expect } from 'vitest';

import rule from './index.js';

const { lint } = stylelint;

const warningsOf = async (code: string) => {
	const {
		// @ts-ignore
		results: [{ warnings, parseErrors }],
	} = await lint({
		code,
		config: {
			plugins: [rule],
			rules: {
				// @ts-ignore
				[rule.ruleName]: true,
			},
		},
	});

	expect(parseErrors).toHaveLength(0);
	return warnings.map((w: { text: string }) => w.text);
};

const message = (found: string) =>
	`Sass の書き方 "${found}" は使えません (@d-zero/no-sass-syntax)`;

describe('Sass syntax left in CSS', () => {
	test.each([
		['$gap: 8px;', '$gap'],
		['.a { $gap: 8px; }', '$gap'],
		['.a { gap: $gap; }', '$gap'],
		['.a { width: -$gap; }', '$gap'],
		['.a { font-family: $font, sans-serif; }', '$font'],
		['.a { margin-block: math.div($a, 2); }', '$a'],
		['.a { width: calc(100% - #{$gap}); }', '#{'],
		['.a { --x: #{$y}; }', '#{'],
		['.a { width: calc(#{unit()}); }', '#{'],
		['.a { width: calc(100% - #{map-get(1, 2)}); }', '#{'],
		['.a { width: var(--b, #{fn(1)}); }', '#{'],
		['.a { width: math.$pi; }', '$pi'],
		['.a { width: calc(10px-$gap); }', '$gap'],
		['.a { background-image: url(#{$path}/a.png); }', '#{'],
		['.a { background-image: url($path + "a.png"); }', '$path'],
		['.a { background-image: url("#{$path}/a.png"); }', '#{$path}'],
		['.a { content: "#{$label}"; }', '#{$label}'],
		['@container (width >= $bp) { .a { color: red; } }', '$bp'],
		['@supports (gap: $gap) { .a { color: red; } }', '$gap'],
		['%a { color: red; }', '%a'],
		['.b %a:hover { color: red; }', '%a'],
		['.a:is(%b) { color: red; }', '%b'],
		['.a[data-x="#{$y}"] { color: red; }', '#{$y}'],
	])('reports %s', async (code, found) => {
		expect(await warningsOf(code)).toStrictEqual([message(found)]);
	});

	test('reports each declaration that has it', async () => {
		expect(await warningsOf('$a: 1px;\n.b { width: $a; }')).toStrictEqual([
			message('$a'),
			message('$a'),
		]);
	});

	test.each([
		'.a { content: "$100"; }',
		'.a { --y: a$b; }',
		'.a { content: "#{name}"; }',
		'.a { background-image: url("/a$b.png"); }',
		'.a { background-image: url(/a$b.png); }',
		'.a { margin: 0 /* $gap */; }',
		'.a { width: 50%; }',
		'.a[href$=".pdf"] { color: red; }',
		'@supports selector(a[href$=".pdf"]) { .a { color: red; } }',
		'@keyframes a { 0% { opacity: 0; } 100% { opacity: 1; } }',
	])('accepts %s', async (code) => {
		expect(await warningsOf(code)).toStrictEqual([]);
	});
});
