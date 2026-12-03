class RacialTraitsRepository extends BaseRepository {

	traits = {};

	async load() {
		const rows = await CsvLoader.load('data/racial-traits.csv');

		for (const row of rows) {
			if (!this.traits[row.id]) {
				const trait = new RacialTrait();
				trait.id = row.id;
				trait.name = row.name;
				trait.description = row.description;
				trait.choiceCount = Number(row.choiceCount);
				trait.replaces = row.replaces ? row.replaces.split(',') : [];

				this.traits[row.id] = trait;
			}

			if (row.effectValueType) {
				const trait = this.traits[row.id];
				const effect = new EffectDefinition();
				effect.name = trait.name;
				effect.effectValues.push(this.createEffectValue(row));

				if (row.isChoice === 'true') {
					trait.choiceEffects.push(effect);
				} else {
					trait.effects.push(effect);
				}
			}
		}
	}

	createEffectValue(row) {
		const classes = {
			Bonus,
			Penalty,
			FixedValue,
			Multiplier,
			DescriptiveEffectValue,
			ClassSkillEffectValue
		};

		const effectValue = new classes[row.effectValueType]();
		effectValue.description = row.effectDescription;

		if (effectValue instanceof NumericEffectValue) {
			effectValue.targetProperty = row.targetProperty;
			effectValue.value = Number(row.value);
			effectValue.type = row.bonusType || null;
			effectValue.situationalCondition = row.situationalCondition || null;
		}

		if (effectValue instanceof ClassSkillEffectValue) {
			effectValue.targetProperty = row.targetProperty;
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