const SelectionComponent = registerComponent('selection-field', {
	extends: BaseInputComponent,
	
	props: {
		options: Array
	},

	template: `
		<field-label
			:text="labelText"
			:type="labelType"
			v-slot="{ placeholder }">

			<select
				class="form-select"
				:class="{ 'select-placeholder': value === '' }"
				v-model="value"
				:aria-label="labelText">
				<option value="" disabled hidden>{{ placeholder }}</option>

				<option v-for="option in options"
					:key="option"
					:value="option">
					{{ option }}
				</option>
			</select>

		</field-label>
	`
});