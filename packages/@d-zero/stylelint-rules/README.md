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

- [`@d-zero/component`](./src/rules/component/)
- [`@d-zero/component-root-disallowed-properties`](./src/rules/component-root-disallowed-properties/)
- [`@d-zero/declaration-value-type-disallowed-list`](./src/rules/declaration-value-type-disallowed-list/)
- [`@d-zero/prefer-individual-transform-properties`](./src/rules/prefer-individual-transform-properties/)
- [`@d-zero/shorthand-property-use-logical`](./src/rules/shorthand-property-use-logical/)
