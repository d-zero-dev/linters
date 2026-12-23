export class Rectangle {
	area() {
		return this.width * this.height;
	}

	constructor(scale) {
		this.#scale = scale;
	}

	get scaledWidth() {
		return this.width * this.#scale;
	}

	#scale = 1;
	width = 2;
	height = this.width * 2;
}
