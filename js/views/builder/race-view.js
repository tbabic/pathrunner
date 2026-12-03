const RaceView = registerComponent('race-view', {

	props: {
		character: Object
	},

	data() {
		return {
			races: ['Human', 'Elf'],
			racialOptions: null
		};
	},

	methods: {
		selectRace(name) {
			this.racialOptions = RacialOptionsFactory[name.toLowerCase()]();

			const race = new Race();
			race.name = this.racialOptions.name;
			race.description = this.racialOptions.description;

			for (const trait of this.racialOptions.baseRacialTraits) {
				const racialTrait = new CharacterRacialTrait();
				racialTrait.trait = trait;
				race.racialTraits.push(racialTrait);
			}

			this.character.race = race;
		},

		selectAlternateTrait(trait) {
			this.character.race.chooseAlternateTrait(trait);
		},

		removeAlternateTrait(racialTrait) {
			this.character.race.removeAlternateTrait(
				racialTrait.trait, this.racialOptions
			);
		},

		getChoiceLabel(effect) {
			const value = effect.effectValues[0];
			return value.targetProperty || value.description;
		},
	},

	template: `
		<div>
			<selection-field
				label-text="Race"
				:options="races"
				:initial-value="character.race ? character.race.name : null"
				@change="selectRace"
			/>

			<div v-if="character.race && racialOptions">

				<racial-trait-selector-view
					:race="character.race"
					:racial-options="racialOptions"
					@select="selectAlternateTrait"
				/>

				<div class="row g-3 mt-2" :key="character.race.name">
					<div v-for="racialTrait in character.race.racialTraits"
						:key="racialTrait.trait.id"
						class="col-12 col-md-6">

						<div class="d-flex justify-content-between align-items-center">
							<div class="fw-bold"
								:class="{ 'text-primary': racialTrait.trait.isAlternate() }">
								{{ racialTrait.trait.name }}
							</div>

							<button v-if="racialTrait.trait.isAlternate()"
								type="button"
								class="btn btn-sm btn-outline-danger"
								@click="removeAlternateTrait(racialTrait)">
								Remove
							</button>
						</div>

						<div>{{ racialTrait.trait.description }}</div>

						<multiple-selection-field
							v-if="racialTrait.trait.choiceCount > 0"
							class="mt-2"
							label-text="Choose option"
							:count="racialTrait.trait.choiceCount"
							:options="racialTrait.trait.choiceEffects"
							:option-label="getChoiceLabel"
							:initial-value="racialTrait.choices"
							:hide-selected="true"
							@change="choices => racialTrait.choices = choices"
						/>

					</div>
				</div>

			</div>
		</div>
	`

});