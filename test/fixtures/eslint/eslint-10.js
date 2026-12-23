/**
 * @param {string} json Text to parse
 * @returns {unknown} The parsed value
 */
export function parse(json) {
	try {
		return JSON.parse(json);
	} catch (error) {
		throw new TypeError(`Not JSON: ${json}`);
	}
}

/**
 * @returns {number} A number
 */
export function overwritten() {
	let value = 1;
	value = 2;
	return value;
}
