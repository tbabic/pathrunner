const NewCharacterView = registerComponent('new-character-view', {

	data() {
		const character = new Character();
	
		return {
			character: character,
			sections: [
				{
					key: 'info',
					title: 'Character Details',
					component: 'character-info-view',
					props: {
						info: character.info
					}
				},
				{
					key: 'race',
					title: 'Race',
					component: 'race-view',
					props: {
						character: character
					}
				},
				{
					key: 'ability-scores',
					title: 'Ability Scores',
					component: 'ability-scores-view',
					props: {
						character: character
					}
				},
				{
					key: 'class',
					title: 'Class',
					component: 'class-selector-view',
					props: {
						character: character
					}
				},
				{
					key: 'abilityScores',
					title: 'Ability Scores',
					component: 'ability-scores-view',
					props: {
						character: character
					}
				}
				
			]
		};
	},

	template: `
		<div class="container py-4">
			<h2 class="mb-4">Create new character</h2>

			<section-navigator :sections="sections">

				<template v-for="section in sections"
					v-slot:[section.key]="{ setComplete, setValid }">

					<component
						:is="section.component"
						v-bind="section.props"
						@completion-change="setComplete"
						@validation-change="setValid"
					/>

				</template>

			</section-navigator>

			<router-link to="/" class="btn btn-outline-secondary mt-4">
				Cancel
			</router-link>
		</div>
	`

});