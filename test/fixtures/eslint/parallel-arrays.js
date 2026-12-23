/* global document */
const names = ['a', 'b'];
const ages = [1, 2];
for (let index = 0; index < names.length && index < ages.length; index++) {
	document.body.append(names[index], ages[index]);
}
