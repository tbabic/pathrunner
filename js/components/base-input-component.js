const BaseInputComponent = {
	props: {
		labelText: String,
		labelType: String,
		initialValue: [String, Number]
	},

	emits: ['change'],

	data() {
		return {
			value: this.initialValue == null ? '' : this.initialValue
		};
	},

	watch: {
		value(newValue) {
			this.$emit('change', newValue);
		}
	}
};