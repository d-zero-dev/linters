/* global document */
const items = [document.body];
items.forEach((item) => {
	item.remove();
});

document.querySelector('p').setAttribute('data-foo', '1');

document.body.append('\x1B[0m', '\x41');
