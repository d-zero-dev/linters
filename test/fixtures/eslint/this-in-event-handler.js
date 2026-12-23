/* global $, document */
$('.c-button').on('focus', function () {
	$(this).addClass('is-active');
});

document.body.addEventListener('focus', function () {
	this.classList.add('is-active');
});
