export const visible = globalThis.innerWidth > 0;

export const promise = new Promise((resolve) => {
	resolve(globalThis.load());
});

export const url = 'http://example.com/';

process.exit(1);
