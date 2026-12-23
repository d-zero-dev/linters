import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

import { expect, onTestFinished, test, vi } from 'vitest';

import { getCZConfig } from './get-cz-config.js';

/**
 * Creates a project in a temporary directory and makes it the current directory of the test.
 * @param {Record<string, string>} files Contents keyed by the path from the project directory
 * @returns {string} Path of the project directory
 */
function createProject(files) {
	const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'commitlint-config-'));
	const cwd = vi.spyOn(process, 'cwd').mockReturnValue(directory);
	onTestFinished(() => {
		cwd.mockRestore();
		fs.rmSync(directory, { recursive: true });
	});

	for (const [name, content] of Object.entries(files)) {
		const file = path.join(directory, name);
		fs.mkdirSync(path.dirname(file), { recursive: true });
		fs.writeFileSync(file, content);
	}

	return directory;
}

/**
 * @param {string} config Path of the cz-customizable configuration
 * @returns {string} The content of package.json
 */
function packageJson(config) {
	return JSON.stringify({ config: { 'cz-customizable': { config } } });
}

test('returns undefined when package.json has no cz-customizable configuration', () => {
	createProject({ 'package.json': '{}' });
	expect(getCZConfig()).toBeUndefined();
});

test('resolves a relative path from the project, not from this package', () => {
	createProject({
		'package.json': packageJson('./cz.config.cjs'),
		'cz.config.cjs': "module.exports = { types: [{ value: 'custom' }] };",
	});
	expect(getCZConfig()).toStrictEqual({ types: [{ value: 'custom' }] });
});

test('reads the default export of an ES module', () => {
	createProject({
		'package.json': packageJson('./cz.config.mjs'),
		'cz.config.mjs': "export default { types: [{ value: 'custom' }] };",
	});
	expect(getCZConfig()).toStrictEqual({ types: [{ value: 'custom' }] });
});

test.each([
	['./node_modules/cz-example', 'index'],
	['node_modules/cz-example/ui', 'ui'],
])('reads %s in node_modules', (config, value) => {
	createProject({
		'package.json': packageJson(config),
		'node_modules/cz-example/index.js':
			"module.exports = { types: [{ value: 'index' }] };",
		'node_modules/cz-example/ui.js': "module.exports = { types: [{ value: 'ui' }] };",
	});
	expect(getCZConfig()).toStrictEqual({ types: [{ value }] });
});

test.each(['./node_modules/cz-example', 'cz-example'])(
	'reads %s from a parent directory of the project',
	(config) => {
		const workspace = createProject({
			'node_modules/cz-example/index.js':
				"module.exports = { types: [{ value: 'hoisted' }] };",
			'packages/app/package.json': packageJson(config),
		});
		vi.spyOn(process, 'cwd').mockReturnValue(path.join(workspace, 'packages/app'));
		expect(getCZConfig()).toStrictEqual({ types: [{ value: 'hoisted' }] });
	},
);

test('throws when the configuration does not exist', () => {
	createProject({ 'package.json': packageJson('./missing.cjs') });
	expect(() => getCZConfig()).toThrow(/missing\.cjs/);
});

test('throws when the configuration has an error', () => {
	createProject({
		'package.json': packageJson('./cz.config.cjs'),
		'cz.config.cjs': "throw new Error('broken config');",
	});
	expect(() => getCZConfig()).toThrow('broken config');
});
