import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';

/**
 * Loads the file that `config.cz-customizable.config` in the package.json of the project names.
 * The path is resolved from package.json, as cz-customizable does, so both read the same file.
 * @returns {import('cz-customizable').Options | undefined} The configuration, or `undefined` when package.json names none
 */
export function getCZConfig() {
	const packageJsonPath = path.resolve(process.cwd(), 'package.json');
	const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
	const czConfigPath = packageJson?.config?.['cz-customizable']?.config;

	if (!czConfigPath) {
		return;
	}

	// An error is not caught here. Without the configuration, commitlint would accept or reject
	// types differently from what the project specifies, with nothing to show why
	const load = createRequire(packageJsonPath);
	const czConfig = load(resolveCZConfig(load, packageJsonPath, czConfigPath));

	return czConfig?.default ?? czConfig;
}

/**
 * @param {ReturnType<typeof createRequire>} load The `require` of the project
 * @param {string} packageJsonPath Path of the package.json of the project
 * @param {string} czConfigPath The path written in package.json
 * @returns {string} The absolute path of the configuration
 */
function resolveCZConfig(load, packageJsonPath, czConfigPath) {
	try {
		return load.resolve(path.resolve(path.dirname(packageJsonPath), czConfigPath));
	} catch (error) {
		const packageName = czConfigPath.replace(/^(?:\.\/)?node_modules\//, '');
		if (packageName.startsWith('.') || path.isAbsolute(packageName)) {
			throw error;
		}

		// The package may be installed in a parent directory, or be written by its name alone
		return load.resolve(packageName);
	}
}
