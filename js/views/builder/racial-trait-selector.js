const RacialTraitSelectorView = registerComponent('racial-trait-selector-view', {

	props: {
		race: Object,
		racialOptions: Object
	},

	emits: ['select'],

	computed: {
		availableAlternateTraits() {
			return this.racialOptions.alternateRacialTraits.filter(
				trait => trait.replaces.every(id => this.isTraitActive(id))
			);
		}
	},

	methods: {
		isTraitActive(id) {
			return this.race.racialTraits.some(
				racialTrait => racialTrait.trait.id === id
			);
		},

		getReplacementNames(trait) {
			return trait.replaces.map(
				id => this.racialOptions.baseRacialTraits.find(
					baseTrait => baseTrait.id === id
				).name
			).join(', ');
		}
	},

	template: `
		<modal-selector
			v-if="racialOptions.alternateRacialTraits.length"
			class="mt-3"
			modal-id="racialTraitModal"
			title="Alternate racial traits"
			button-text="Choose alternate racial traits"
			:options="availableAlternateTraits"
			@select="trait => $emit('select', trait)">

			<template v-slot="{ option }">

				<div class="fw-bold">{{ option.name }}</div>
				<div>{{ option.description }}</div>

				<div class="text-secondary mt-2">
					Replaces: {{ getReplacementNames(option) }}
				</div>

			</template>

		</modal-selector>
	`

});