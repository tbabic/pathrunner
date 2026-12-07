class Race {

	name = '';
	description = '';
	racialTraits = [];
	character = null;

	applyTo(character) {
		if (this.character !== null) {
			return;
		}
		if (character.race !== null) {
			character.race.removeFrom(character);
		}

		this.character = character;
		this.character.race = this;

		for (const racialTrait of this.racialTraits) {
			racialTrait.applyTo(character);
		}
	}

	removeFrom(character) {
		if (this.character !== character) {
			return;
		}
		
		for (const racialTrait of this.racialTraits) {
			racialTrait.removeFrom(character);
		}
		this.character.race = null;
		this.character = null;
	}

	chooseAlternateTrait(trait) {
		let characterTrait;
	
		if (trait instanceof CharacterRacialTrait) {
			characterTrait = trait;
		} else if (trait instanceof RacialTrait) {
			characterTrait = new CharacterRacialTrait();
			characterTrait.trait = trait;
		} else {
			throw new TypeError("Invalid racial trait type.");
		}
	
		const alternateTrait = characterTrait.trait;
	
		if (!alternateTrait.isAlternate()) {
			throw new Error("Does not replace any traits: " + alternateTrait.name);
		}
	
		const indices = [];
	
		for (let i = this.racialTraits.length - 1; i >= 0; i--) {
			const activeTrait = this.racialTraits[i].trait;
	
			if (alternateTrait.replaces.includes(activeTrait.id)) {
				indices.push(i);
			}
		}
	
		if (indices.length !== alternateTrait.replaces.length) {
			throw new Error("Not all base traits present: " + alternateTrait.name);
		}
	
		for (const index of indices) {
			this.racialTraits[index].removeFrom(this.character);
			this.racialTraits.splice(index, 1);
		}
	
		this.racialTraits.push(characterTrait);
		characterTrait.applyTo(this.character);
		return this.racialTraits[this.racialTraits.length - 1];
	}

	removeAlternateTrait(alternateTrait, racialOptions) {
		const index = this.racialTraits.findIndex(
			t => t.trait.id === alternateTrait.id
		);

		if (index === -1) {
			throw new Error("Alternate trait not found: " + alternateTrait.name);
		}

		const replacedTraits = [];

		for (const id of alternateTrait.replaces) {
			const trait = racialOptions.baseRacialTraits.find(t => t.id === id);

			if (!trait) {
				throw new Error("Could not find base trait with id: " + id);
			}

			const characterTrait = new CharacterRacialTrait();
			characterTrait.trait = trait;

			replacedTraits.push(characterTrait);
		}

		for (const characterTrait of replacedTraits) {
			characterTrait.applyTo(this.character);
		}

		this.racialTraits[index].removeFrom(this.character);

		this.racialTraits.splice(index, 1);
		this.racialTraits = this.racialTraits.concat(replacedTraits);
	}

	isValid() {

		for (const racialTrait of this.racialTraits) {
			const choices = racialTrait.choices;

			if (choices.length != racialTrait.trait.choiceCount) {
				return false;
			}
		}

		return true;
	}

}

class RacialOptions {

	name = '';
	description = '';
	baseRacialTraits = [];
	alternateRacialTraits = [];

}

const RacialOptionsFactory = {

	human() {
		const race = new RacialOptions();
		race.name = 'Human';
		race.baseRacialTraits = [
			racialTraitsRepository.get('human-ability-score-trait'),
			racialTraitsRepository.get('human-type-trait'),
			racialTraitsRepository.get('medium-size-trait'),
			racialTraitsRepository.get('normal-speed-trait'),
			racialTraitsRepository.get('bonus-feat-trait'),
			racialTraitsRepository.get('skilled-trait'),
			racialTraitsRepository.get('human-languages-trait')
		];
		race.alternateRacialTraits = racialTraitsRepository.getAlternateTraits(race.name);
		return race;
	},

	elf() {
		const race = new RacialOptions();
		race.name = 'Elf';
		race.baseRacialTraits = [
			racialTraitsRepository.get('elf-ability-score-trait'),
			racialTraitsRepository.get('elf-type-trait'),
			racialTraitsRepository.get('medium-size-trait'),
			racialTraitsRepository.get('normal-speed-trait'),
			racialTraitsRepository.get('low-light-vision-trait'),
			racialTraitsRepository.get('elven-immunities-trait'),
			racialTraitsRepository.get('elven-magic-trait'),
			racialTraitsRepository.get('keen-senses-trait'),
			racialTraitsRepository.get('elven-weapon-familiarity-trait'),
			racialTraitsRepository.get('elf-languages-trait')
		];
		race.alternateRacialTraits = racialTraitsRepository.getAlternateTraits(race.name);
		return race;
	},

	

};

