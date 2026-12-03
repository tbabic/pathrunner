class RacialTraitsRepository extends BaseRepository {

	traits = {};

	async load() {
		const rows = await CsvLoader.load('data/racial-traits.csv');

		for (const row of rows) {
			if (!this.traits[row.id]) {
				const trait = new RacialTrait();
				trait.name = row.name;
				trait.type = row.traitType;
				trait.description = row.description;
				trait.replaces = row.replaces ? row.replaces.split(',') : [];

				this.traits[row.id] = trait;
			}

			if (row.effectValueType) {
				const effectValue = this.createEffectValue(row);

				const effect = new EffectDefinition();
				effect.name = this.traits[row.id].name;
				effect.effectValues.push(effectValue);

				this.traits[row.id].effects.push(effect);
			}
		}
	}

	createEffectValue(row) {
		const classes = {
			Bonus,
			Penalty,
			FixedValue,
			Multiplier,
			DescriptiveEffectValue
		};

		const effectValue = new classes[row.effectValueType]();
		effectValue.description = row.effectDescription;

		if (effectValue instanceof NumericEffectValue) {
			effectValue.targetProperty = row.targetProperty;
			effectValue.value = Number(row.value);
			effectValue.type = row.bonusType || null;
			effectValue.situationalCondition = row.situationalCondition || null;
		}

		return effectValue;
	}

	get(id) {
		return this.traits[id];
	}

	getAlternateTraits(raceName) {
		const traits = [];
		const prefix = raceName.toLowerCase() + '-';
	
		for (const id in this.traits) {
			const trait = this.traits[id];
	
			if (id.startsWith(prefix) && trait.isAlternate()) {
				traits.push(trait);
			}
		}
	
		return traits;
	}
}

const racialTraitsRepository = new RacialTraitsRepository();