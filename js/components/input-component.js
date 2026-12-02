const InputComponent = registerComponent('input-field', {
	extends: BaseInputComponent,

	props: {
		type: String
	},

	template: `
		<field-label
			:text="labelText"
			:type="labelType"
			v-slot="{ placeholder }">

			<input
				:type="type"
				:placeholder="placeholder"
				:aria-label="labelText"
				class="form-control"
				v-model="value"
			/>

		</field-label>
	`
});