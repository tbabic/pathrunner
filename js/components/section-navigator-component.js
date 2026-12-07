const SectionNavigatorComponent = registerComponent('section-navigator', {

	props: {
		sections: Array
	},

	data() {
		return {
			activeSection: 0,
			completedSections: {},
			validSections: {}
		};
	},

	methods: {
		canNavigate(index) {
			if (index < 0 || index >= this.sections.length) {
				return false;
			}

			if (index <= this.activeSection) {
				return true;
			}

			for (let i = 0; i < index; i++) {
				if (!this.completedSections[i] || !this.validSections[i]) {
					return false;
				}
			}

			return true;
		}
	},

	template: `
		<div class="row g-3">

			<div class="col-12 col-md-3">
				<div class="nav nav-pills flex-nowrap flex-md-column overflow-auto gap-1">
					<button v-for="(section, index) in sections"
						:key="section.key"
						type="button"
						class="nav-link text-nowrap text-start"
						:class="{ active: activeSection === index }"
						:disabled="!canNavigate(index)"
						@click="activeSection = index">
						{{ section.title }}
					</button>
				</div>
			</div>

			<div class="col-12 col-md-9">

				<div v-for="(section, index) in sections"
					:key="section.key"
					v-show="activeSection === index">

					<h4 class="mb-3">{{ section.title }}</h4>

					<slot
						:name="section.key"
						:set-complete="value => completedSections[index] = value"
						:set-valid="value => validSections[index] = value"
					/>

				</div>

				<div class="d-flex justify-content-between mt-4">
					<button type="button"
						class="btn btn-outline-secondary"
						:disabled="activeSection <= 0"
						@click="activeSection--">
						Previous
					</button>

					<button type="button"
						class="btn btn-primary"
						:disabled="!canNavigate(activeSection + 1)"
						@click="activeSection++">
						Next
					</button>
				</div>

			</div>

		</div>
	`

});