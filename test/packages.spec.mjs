import fs from 'node:fs';

import { describe, expect, test } from 'vitest';

const packageFiles = fs.globSync('packages/@d-zero/*/package.json');

describe('published packages', () => {
	test.each(packageFiles)('%s supports Node.js 26 and later', (packageFile) => {
		const { engines } = JSON.parse(fs.readFileSync(packageFile, 'utf8'));
		expect(engines.node).toBe('>=26.0.0');
	});
});
