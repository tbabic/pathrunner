const ModalComponent = registerComponent('modal', {

	props: {
		modalId: String,
		title: String,
		buttonText: String
	},

	template: `
		<div>
			<button type="button"
				class="btn btn-outline-primary"
				data-bs-toggle="modal"
				:data-bs-target="'#' + modalId">
				{{ buttonText }}
			</button>

			<div class="modal" :id="modalId" tabindex="-1">
				<div class="modal-dialog modal-lg modal-dialog-scrollable">
					<div class="modal-content">

						<div class="modal-header">
							<h5 class="modal-title">{{ title }}</h5>

							<button type="button"
								class="btn-close"
								data-bs-dismiss="modal"
								aria-label="Close">
							</button>
						</div>

						<div class="modal-body">
							<slot />
						</div>

					</div>
				</div>
			</div>
		</div>
	`

});