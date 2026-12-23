import { readFileSync } from 'node:fs';

import noClickEvent from './rules/no-click-event/index.js';

const packageJson: { name: string; version: string } = JSON.parse(
	readFileSync(new URL('../package.json', import.meta.url), 'utf8'),
);

const plugin = {
	meta: {
		name: packageJson.name,
		version: packageJson.version,
	},
	rules: {
		'no-click-event': noClickEvent,
	},
};

export default plugin;
