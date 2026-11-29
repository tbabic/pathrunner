const HomeView = {
	template: `
		<div class="container py-5 text-center">
			<h1 class="mb-4">Pathrunner</h1>

			<div class="d-grid gap-3 col-6 mx-auto">
				<router-link to="/builder" class="btn btn-primary btn-lg">
					Build Character
				</router-link>

				<router-link to="/runner" class="btn btn-outline-primary btn-lg">
					Run Character
				</router-link>
			</div>
		</div>
	`
};