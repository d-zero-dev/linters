import { describe, expect, test } from 'vitest';

import packageJson from '../package.json' with { type: 'json' };

import plugin from './index.js';

describe('meta', () => {
	test('uses the name and version of the published package', () => {
		expect(plugin.meta).toStrictEqual({
			name: '@d-zero/eslint-plugin',
			version: packageJson.version,
		});
	});
});
