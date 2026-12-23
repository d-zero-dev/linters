module.exports = {
	extends: ['stylelint-config-recess-order'],
	plugins: ['stylelint-order'],
	rules: {
		'order/order': [
			'custom-properties',
			{
				type: 'at-rule',
				name: 'custom-media',
			},
			'declarations',
			{
				type: 'at-rule',
				name: 'supports',
			},
			{
				type: 'at-rule',
				name: 'media',
				hasBlock: true,
			},
			'rules',
		],
	},
};
