# @d-zero/declaration-value-type-disallowed-list

Specify a list of disallowed values according to type within declarations.

<!-- prettier-ignore -->
```css
a { flex: 0 1 100px; }
/**           ↑
 * This value has "<length-percentage>" as its type */
```

The **type** is derived by [CSSTree](https://csstree.github.io/docs/syntax/#report&title=Types&q=ZGljdC5bdHlwZT0iVHlwZSJd) and is limited to those registered with it.

## Options

`object`: `{ "type-name": ["array", "of", "value", "pattern"] | { "patterns": ["array", "of", "value", "pattern"], "ignoreProperties": ["array", "of", "property"] } }`

To match with a regular expression, enclose a type name, a pattern, or a property in slashes. Otherwise, it must match exactly.

Given:

```json
{
	"length": ["/[0-9]+px/"],
	"/^length|percentage$/": ["100vw"],
	"number": {
		"patterns": ["/[0-9]+/"],
		"ignoreProperties": ["line-height"]
	}
}
```
