const MultipleSelectionComponent = registerComponent('multiple-selection-field', {

	props: {
		labelText: String,
		labelType: String,
		options: Array,
		optionLabel: Function,
		initialValue: Array,
		count: Number,
		hideSelected: Boolean
	},

	emits: ['change'],

	data() {
		return {
			values: this.initialValue ? this.initialValue.slice() : []
		};
	},

	methods: {
		getAvailableOptions(index) {
			if (!this.hideSelected) {
				return this.options;
			}
		
			const selectedOptions = this.values.filter(
				(value, i) => i !== index
			);
		
			return this.options.filter(
				option => !selectedOptions.includes(option)
			);
		},

		selectValue(index, value) {
			this.values[index] = value;
			this.$emit('change', this.values.slice());
		}
	},

	template: `
		<div class="d-grid gap-2">

			<selection-field
				v-for="number in count"
				:key="number"
				:label-text="labelText"
				:label-type="labelType"
				:options="getAvailableOptions(number - 1)"
				:option-label="optionLabel"
				:initial-value="values[number - 1]"
				:disabled="number > values.length + 1"
				@change="value => selectValue(number - 1, value)"
			/>

		</div>
	`

});