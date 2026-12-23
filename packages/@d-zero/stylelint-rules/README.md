# `@d-zero/stylelint-rules`

Rules plugin for [stylelint](https://stylelint.io/).

## Installation

```sh
npm install @d-zero/stylelint-rules --save-dev
```

## Configuration

Add the following to your `.stylelintrc` file:

```json
{
	"plugins": ["@d-zero/stylelint-rules"],
	"rules": {
		"@d-zero/declaration-value-type-disallowed-list": {
			"length": ["/10px/"]
		}
	}
}
```

## Rules

- [`@d-zero/component`](./src/rules/component/): class names must match the file name
- [`@d-zero/component-root-disallowed-properties`](./src/rules/component-root-disallowed-properties/): disallows layout properties on a component root
- [`@d-zero/declaration-value-type-disallowed-list`](./src/rules/declaration-value-type-disallowed-list/): disallows values by their type
- [`@d-zero/no-sass-syntax`](./src/rules/no-sass-syntax/): reports Sass syntax left in CSS
- [`@d-zero/prefer-individual-transform-properties`](./src/rules/prefer-individual-transform-properties/): prefers `translate`, `rotate` and `scale` over `transform`
- [`@d-zero/shorthand-property-use-logical`](./src/rules/shorthand-property-use-logical/): warns on multi-value shorthands that logical properties could replace
