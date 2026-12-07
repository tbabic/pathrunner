class RacesRepository extends BaseRepository {

	races = new Map();

	async load() {
		const data = await JsonLoader.load('data/races.json');

		for (const entry of data) {
			const race = new RacialOptions();

			race.name = entry.name;
			race.description = entry.description ?? '';

			for (const trait of entry.baseRacialTraits) {
				race.baseRacialTraits.push(this.createTrait(trait));
			}

			for (const trait of entry.alternateRacialTraits) {
				race.alternateRacialTraits.push(this.createTrait(trait));
			}

			this.races.set(race.name, race);
		}
	}

	createTrait(data) {
		const trait = new RacialTrait();

		trait.id = data.id;
		trait.name = data.name;
		trait.description = data.description ?? '';
		trait.choiceCount = data.choiceCount ?? 0;
		trait.replaces = data.replaces ?? [];

		for (const value of data.effectValues ?? []) {
			trait.effectValues.push(
				EffectValueFactory.create(value, trait.id)
			);
		}

		for (const value of data.choiceEffects ?? []) {
			trait.choiceEffects.push(
				EffectValueFactory.create(value, trait.id)
			);
		}

		return trait;
	}

	get(name) {
		return this.races.get(name);
	}

	getNames() {
		return Array.from(this.races.keys());
	}

}

const racesRepository = new RacesRepository();