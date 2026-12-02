const LinkButtonsComponent = registerComponent('link-buttons', {
	props: {
		title: String,
		description: String,
		buttons: Array
	},

	template: `
		<div class="card h-100 shadow-sm">
			<div class="card-body">
				<h2 class="h4">{{ title }}</h2>
				<p v-if="description" class="text-secondary">
					{{ description }}
				</p>

				<div class="d-grid gap-2">
					<router-link
						v-for="button in buttons"
						:key="button.label"
						:to="button.to"
						:class="'btn btn-' + (button.variant || 'primary')">
						{{ button.label }}
					</router-link>
				</div>
			</div>
		</div>
	`
});