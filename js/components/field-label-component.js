const FieldLabelComponent = registerComponent('field-label', {
	props: {
		text: String,
		type: {
			type: String,
			default: 'placeholder'
		}
	},

	template: `
		<div class="field-label">
			<label v-if="type === 'label'" class="form-label">
				{{ text }}
			</label>

			<slot :placeholder="type === 'placeholder' ? text : ''" />
		</div>
	`
});