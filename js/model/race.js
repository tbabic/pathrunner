class Race {

	name = '';
	description = '';
	racialTraits = [];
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

