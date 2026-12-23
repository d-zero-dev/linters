import stylelint from 'stylelint';
import { describe, test, expect } from 'vitest';

import rule from './index.js';

const { lint } = stylelint;

const config = (settings: Record<string, unknown> | boolean = true) => ({
	plugins: [rule],
	rules: {
		// @ts-ignore
		[rule.ruleName]: settings,
	},
});

describe('Exact Match', () => {
	test('matched', async () => {
		const {
			// @ts-ignore
			results: [{ warnings, parseErrors }],
		} = await lint({
			codeFilename: 'test.css',
			code: '.test { color: currentColor; }',
			config: config({}),
		});

		expect(parseErrors).toHaveLength(0);
		expect(warnings).toHaveLength(0);
	});

	test('unmatched', async () => {
		const {
			// @ts-ignore
			results: [{ warnings, parseErrors }],
		} = await lint({
			codeFilename: 'test.css',
			code: '.text, *, div.test { color: currentColor; .test { color: inherit; } }',
			config: config({}),
		});

		expect(parseErrors).toHaveLength(0);
		expect(warnings).toStrictEqual([
			{
				column: 1,
				endColumn: 70,
				endLine: 1,
				line: 1,
				rule: '@d-zero/component',
				severity: 'error',
				text: 'クラス名がファイル名と一致しないか、コンポーネント命名規則（test__）で始まっていません (@d-zero/component)',
				url: undefined,
				fix: undefined,
			},
		]);
	});
});

describe('Component Naming Convention for CSS', () => {
	test('exact match in CSS', async () => {
		const {
			// @ts-ignore
			results: [{ warnings, parseErrors }],
		} = await lint({
			codeFilename: 'button.css',
			code: '.button { color: currentColor; }',
			config: config({}),
		});

		expect(parseErrors).toHaveLength(0);
		expect(warnings).toHaveLength(0);
	});

	test('component element match in CSS', async () => {
		const {
			// @ts-ignore
			results: [{ warnings, parseErrors }],
		} = await lint({
			codeFilename: 'button.css',
			code: '.button__text { color: currentColor; }',
			config: config({}),
		});

		expect(parseErrors).toHaveLength(0);
		expect(warnings).toHaveLength(0);
	});

	test('multiple component elements in CSS (auto-allow)', async () => {
		const {
			// @ts-ignore
			results: [{ warnings, parseErrors }],
		} = await lint({
			codeFilename: 'button.css',
			code: '.button__text, .button__icon { color: currentColor; }',
			config: config({}),
		});

		expect(parseErrors).toHaveLength(0);
		expect(warnings).toHaveLength(0);
	});

	test('mixed component and component elements in CSS', async () => {
		const {
			// @ts-ignore
			results: [{ warnings, parseErrors }],
		} = await lint({
			codeFilename: 'button.css',
			code: '.button, .button__text, .button__icon { color: currentColor; }',
			config: config({}),
		});

		expect(parseErrors).toHaveLength(0);
		expect(warnings).toHaveLength(0);
	});

	test('invalid component naming convention in CSS', async () => {
		const {
			// @ts-ignore
			results: [{ warnings, parseErrors }],
		} = await lint({
			codeFilename: 'button.css',
			code: '.card__text { color: currentColor; }',
			config: config({}),
		});

		expect(parseErrors).toHaveLength(0);
		expect(warnings).toStrictEqual([
			{
				column: 1,
				endColumn: 37,
				endLine: 1,
				line: 1,
				rule: '@d-zero/component',
				severity: 'error',
				text: 'クラス名がファイル名と一致しないか、コンポーネント命名規則（button__）で始まっていません (@d-zero/component)',
				url: undefined,
				fix: undefined,
			},
		]);
	});

	test('CSS with wrong component name', async () => {
		const {
			// @ts-ignore
			results: [{ warnings, parseErrors }],
		} = await lint({
			codeFilename: 'button.css',
			code: '.card { color: currentColor; }',
			config: config({}),
		});

		expect(parseErrors).toHaveLength(0);
		expect(warnings).toStrictEqual([
			{
				column: 1,
				endColumn: 31,
				endLine: 1,
				line: 1,
				rule: '@d-zero/component',
				severity: 'error',
				text: 'クラス名がファイル名と一致しないか、コンポーネント命名規則（button__）で始まっていません (@d-zero/component)',
				url: undefined,
				fix: undefined,
			},
		]);
	});
});

describe('Extensions other than .css', () => {
	test('applies the same judgement as .css', async () => {
		const {
			// @ts-ignore
			results: [{ warnings, parseErrors }],
		} = await lint({
			codeFilename: 'button.vue',
			code: `.button, .button__icon { color: currentColor; }
.button__text { color: currentColor; }`,
			config: config({}),
		});

		expect(parseErrors).toHaveLength(0);
		expect(warnings).toHaveLength(0);
	});
});

describe('Selector lists', () => {
	test.each(['.button, .card', '.card, .button', '.button, .button__icon, [hidden]'])(
		'reports `%s`, which has a selector outside the component',
		async (selector) => {
			const {
				// @ts-ignore
				results: [{ warnings }],
			} = await lint({
				codeFilename: 'button.css',
				code: `${selector} { color: currentColor; }`,
				config: config({}),
			});

			expect(warnings).toHaveLength(1);
		},
	);

	test('accepts a list whose selectors all contain the component class', async () => {
		const {
			// @ts-ignore
			results: [{ warnings }],
		} = await lint({
			codeFilename: 'button.css',
			code: '.button, .l-main .button, .button__text:hover { color: currentColor; }',
			config: config({}),
		});

		expect(warnings).toHaveLength(0);
	});
});

describe('Selectors with `:is()` and `:where()`', () => {
	test.each([
		':where(.button) { color: currentColor; }',
		':is(.button, .button__text) { color: currentColor; }',
		'.l-main :where(.button) { color: currentColor; }',
		':WHERE(:is(.button)) { color: currentColor; }',
	])('accepts a selector whose arguments all belong: %s', async (code) => {
		const {
			// @ts-ignore
			results: [{ warnings }],
		} = await lint({
			codeFilename: 'button.css',
			code,
			config: config({}),
		});

		expect(warnings).toHaveLength(0);
	});

	test.each([
		':is(.button, .card) { color: currentColor; }',
		':where(.card) { color: currentColor; }',
		':not(.button) { color: currentColor; }',
	])('reports a selector with an argument outside the component: %s', async (code) => {
		const {
			// @ts-ignore
			results: [{ warnings }],
		} = await lint({
			codeFilename: 'button.css',
			code,
			config: config({}),
		});

		expect(warnings).toHaveLength(1);
	});
});

describe('Rules inside at-rules', () => {
	test.each([
		['@media (width >= 768px) {', '}'],
		['@supports (display: grid) {', '}'],
		['@container (width >= 400px) {', '}'],
		['@layer components {', '}'],
		['@starting-style {', '}'],
		['@MEDIA print {', '}'],
		['@media print { @supports (display: grid) {', '} }'],
	])('checks the rules inside `%s`', async (opening, closing) => {
		const {
			// @ts-ignore
			results: [{ warnings }],
		} = await lint({
			codeFilename: 'button.css',
			code: `.button { color: currentColor; }
${opening} .card { color: currentColor; } ${closing}`,
			config: config({}),
		});

		expect(warnings.map((w: { line: number }) => w.line)).toStrictEqual([2]);
	});

	test('counts a rule inside an at-rule as the component definition', async () => {
		const {
			// @ts-ignore
			results: [{ warnings }],
		} = await lint({
			codeFilename: 'button.css',
			code: '@layer components { .button { color: currentColor; } }',
			config: config({}),
		});

		expect(warnings).toHaveLength(0);
	});

	test.each([
		['keyframe selectors', '@keyframes fade { from { opacity: 0; } to { opacity: 1; } }'],
		['selectors relative to a scope root', '@scope (.button) { img { color: red; } }'],
		['nested rules', '.button { & .card { color: currentColor; } }'],
	])('does not check %s', async (_, code) => {
		const {
			// @ts-ignore
			results: [{ warnings }],
		} = await lint({
			codeFilename: 'button.css',
			code: `.button { color: currentColor; }
${code}`,
			config: config({}),
		});

		expect(warnings).toHaveLength(0);
	});
});

describe('Selectors that cannot be parsed', () => {
	test.each([
		'// header\n.button { color: currentColor; }',
		'@media print {\n// header\n.button { color: currentColor; } }',
	])('reports a parse error instead of throwing: %j', async (code) => {
		const {
			// @ts-ignore
			results: [{ parseErrors, warnings }],
		} = await lint({
			codeFilename: 'button.css',
			code,
			config: config({}),
		});

		expect(parseErrors).toHaveLength(1);
		expect(warnings).toHaveLength(0);
	});
});

describe('Options', () => {
	test('ignores the removed allowMultipleSelectors option', async () => {
		const {
			// @ts-ignore
			results: [{ warnings, parseErrors }],
		} = await lint({
			codeFilename: 'button.css',
			code: '.button, .button__text, .button__icon { color: currentColor; }',
			config: config({
				allowMultipleSelectors: false, // 削除したオプション。指定しても無視する
			}),
		});

		expect(parseErrors).toHaveLength(0);
		expect(warnings).toHaveLength(0);
	});

	test('CSS files allow multiple rules', async () => {
		const {
			// @ts-ignore
			results: [{ warnings, parseErrors }],
		} = await lint({
			codeFilename: 'button.css',
			code: `.button { color: currentColor; }
.button__text { font-size: 14px; }
.button__icon { width: 16px; }`,
			config: config({}),
		});

		expect(parseErrors).toHaveLength(0);
		expect(warnings).toHaveLength(0);
	});

	test('CSS files reject multiple components', async () => {
		const {
			// @ts-ignore
			results: [{ warnings, parseErrors }],
		} = await lint({
			codeFilename: 'c-component.css',
			code: `.c-component { --prop: value; }
.c-component__element { --prop: value; }
.c-component2 { --prop: value; }
.c-specific { --prop: value; }`,
			config: config({}),
		});

		expect(parseErrors).toHaveLength(0);
		expect(warnings).toHaveLength(2);
		expect(warnings[0].text).toBe(
			'クラス名がファイル名と一致しないか、コンポーネント命名規則（c-component__）で始まっていません (@d-zero/component)',
		);
		expect(warnings[1].text).toBe(
			'クラス名がファイル名と一致しないか、コンポーネント命名規則（c-component__）で始まっていません (@d-zero/component)',
		);
	});
});
