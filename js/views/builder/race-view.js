const RaceView = registerComponent('race-view', {

	props: {
		character: Object
	},

	data() {
		return {
			races: ['Human', 'Elf']
		};
	},

	methods: {
		selectRace(name) {
			this.racialOptions = RacialOptionsFactory[name.toLowerCase()]();
		
			const race = new Race();
			race.name = this.racialOptions.name;
			race.description = this.racialOptions.description;
		
			for (const trait of this.racialOptions.baseRacialTraits) {
				const characterTrait = new CharacterRacialTrait();
				characterTrait.trait = trait;
		
				race.racialTraits.push(characterTrait);
			}
		
			this.character.race = race;
		},

		getChoiceOptions(racialTrait) {
			return racialTrait.trait.effects.map(effect => effect.effectValues[0].targetProperty);
		},
		
		getSelectedChoice(racialTrait) {
			if (racialTrait.choices.length === 0) {
				return null;
			}
		
			return racialTrait.choices[0].effectValues[0].targetProperty;
		},
		
		selectChoice(racialTrait, value) {
			const effect = racialTrait.trait.effects.find(
				effect => effect.effectValues[0].targetProperty === value
			);
		
			racialTrait.choices = [effect];
		},

		chooseAlternateRacialTraits() {
		}
	},

	template: `
		<div>
			<selection-field
				label-text="Race"
				:options="races"
				:initial-value="character.race ? character.race.name : null"
				@change="selectRace"
			/>

			<div v-if="character.race">
				<div v-if="racialOptions.alternateRacialTraits.length" class="mt-3">
					<button type="button"
						class="btn btn-outline-primary"
						@click="chooseAlternateRacialTraits">
						Choose alternate racial traits
					</button>
				</div>

				<div class="row g-3 mt-2">
					<div v-for="racialTrait in character.race.racialTraits"
						:key="racialTrait.trait.name"
						class="col-12 col-md-6">

						<div class="fw-bold">{{ racialTrait.trait.name }}</div>
						<div>{{ racialTrait.trait.description }}</div>

						<selection-field
							v-if="racialTrait.trait.type === 'choice'"
							class="mt-2"
							label-text="Choose ability score"
							:options="getChoiceOptions(racialTrait)"
							:initial-value="getSelectedChoice(racialTrait)"
							@change="value => selectChoice(racialTrait, value)"
						/>
					</div>
				</div>
			</div>
		</div>
	`

});