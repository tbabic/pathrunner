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
			const trait = racialTraitsRepository.get(id);

			return this.race.racialTraits.some(
				racialTrait => Vue.toRaw(racialTrait.trait) === trait
			);
		},

		getReplacementNames(trait) {
			return trait.replaces.map(
				id => racialTraitsRepository.get(id).name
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