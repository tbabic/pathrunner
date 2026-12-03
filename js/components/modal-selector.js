const ModalSelectorComponent = registerComponent('modal-selector', {

	props: {
		modalId: String,
		title: String,
		buttonText: String,
		options: Array
	},

	emits: ['select'],

	template: `
		<modal
			:modal-id="modalId"
			:title="title"
			:button-text="buttonText">

			<div v-if="!options.length">
				No available options.
			</div>

			<div v-for="(option, index) in options"
				:key="index"
				class="border rounded p-3 mb-2">

				<slot :option="option">
					{{ option }}
				</slot>

				<button type="button"
					class="btn btn-sm btn-outline-primary mt-2"
					data-bs-dismiss="modal"
					@click="$emit('select', option)">
					Select
				</button>

			</div>

		</modal>
	`

});