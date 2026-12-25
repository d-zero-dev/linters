import type { CommandType } from './types.js';

export const commands: Record<CommandType, string> = {
	cspell: 'cspell --no-must-find-files --show-suggestions',
	eslint: 'eslint --fix',
	// Markuplint v5 は警告だけなら終了コード 0 で終わるため、Markuplint v4 と同じく警告でもコミットを止める
	markuplint: 'markuplint --no-allow-warnings',
	// oxfmt と oxlint は、渡されたファイルがすべて除外対象だとエラーで終わるため、Prettier と ESLint と同じく成功で終わらせる
	oxfmt: 'oxfmt --write --no-error-on-unmatched-pattern',
	oxlint: 'oxlint --fix --no-error-on-unmatched-pattern',
	prettier: 'prettier --write',
	puglint: 'pug-lint',
	stylelint: 'stylelint --fix',
	textlint: 'textlint',
};
