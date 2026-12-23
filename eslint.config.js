import dz from '@d-zero/eslint-config';

/**
 * @type {import('eslint').Linter.Config[]}
 */
export default [
	...dz.configs.base,
	{
		files: ['*.mjs', '**/*.spec.{js,mjs}'],
		rules: {
			'import-x/no-extraneous-dependencies': 0,
		},
	},
	{
		files: [
			'.textlintrc.js',
			'**/cz-config/**',
			'**/pug-lint-config/**',
			'**/stylelint-config/**',
			'**/textlint-config/**',
		],
		...dz.configs.commonjs,
	},
	{
		ignores: [
			// The scripts of the skills are copies that `/ai-setup` distributes to several
			// repositories. A fix made only here is overwritten by the next distribution
			'.claude/**',
			'**/lib/**/*',
			'**/dist/**',
			'test/fixtures/**',
			'**/*.json',
		],
	},
];
