const SelectionComponent = registerComponent('selection-field', {

	extends: BaseInputComponent,

	props: {
		initialValue: [String, Number, Object],
		options: Array,
		optionLabel: Function,
		disabled: Boolean,
		disabledOptions: {
			type: Array,
			default: () => []
		}
	},

	methods: {
		getOptionLabel(option) {
			if (this.optionLabel) {
				return this.optionLabel(option);
			}

			return option;
		}
	},

	template: `
		<field-label :text="labelText" :type="labelType"
			v-slot="{ placeholder }">

			<select v-model="value"
				class="form-select"
				:class="{ 'select-placeholder': value === '' }"
				:disabled="disabled"
				:aria-label="labelText">

				<option value="" disabled hidden>
					{{ placeholder }}
				</option>

				<option v-for="(option, index) in options"
					:key="index"
					:value="option"
					:disabled="disabledOptions.includes(option)">
					{{ getOptionLabel(option) }}
				</option>

			</select>

		</field-label>
	`

});