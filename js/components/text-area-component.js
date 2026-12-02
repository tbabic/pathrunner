const TextareaComponent = registerComponent('textarea-field', {
	extends: BaseInputComponent,
	props: {
		rows: Number
	},

	data() {
		return {
			value: this.initialValue
		};
	},

	template: `
		<field-label
			:text="labelText"
			:type="labelType"
			v-slot="{ placeholder }">

			<textarea
				class="form-control"
				:placeholder="placeholder"
				:aria-label="labelText"
				:rows="rows"
				v-model="value"
			></textarea>

		</field-label>
	`
});