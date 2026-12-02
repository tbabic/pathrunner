const HomeView = registerComponent('home-view', {
	
	template: `
		<div class="container py-4">

			<div class="text-center mb-4">
				<h1>Pathrunner</h1>
				<p class="text-secondary">
					Character Builder and Runner for Pathfinder 1e
				</p>
			</div>

			<div class="row g-2 mb-4">
				<div class="col-12 col-md-6 d-grid">
					<router-link
						to="/builder/create-new-character"
						class="btn btn-primary btn-lg">
						Create new character
					</router-link>
				</div>

				<div class="col-12 col-md-6 d-grid">
					<button
						class="btn btn-outline-primary btn-lg"
						@click="$refs.importFile.click()">
						Import character
					</button>

					<input
						ref="importFile"
						type="file"
						accept=".json"
						hidden
					/>
				</div>
			</div>

		</div>
	`
});