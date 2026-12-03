const NewCharacterView = registerComponent('new-character-view', {

	data() {
		const character = new Character();
	
		return {
			character: character,
			sections: [
				{
					title: 'Character Details',
					component: Vue.markRaw(CharacterInfoView),
					props: { info: character.info }
				},
				{
					title: 'Race',
					component: Vue.markRaw(RaceView),
					props: { character: character }
				}
			]
		};
	},

	template: `
		<div class="container py-4">

			<h2 class="mb-4">Create new character</h2>

			<details v-for="(section, index) in sections"
				:key="section.title"
				:open="index === 0 || index === 1"
				class="card mb-3">

				<summary class="card-header fw-bold">
					{{ section.title }}
				</summary>

				<div class="card-body">
					<component :is="section.component" v-bind="section.props" />
				</div>

			</details>

			<router-link to="/" class="btn btn-outline-secondary">
				Cancel
			</router-link>

		</div>
	`
});