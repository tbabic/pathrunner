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
				trait.replaces = row.replaces
					? row.replaces.split(',').map(id => id.trim())
					: [];

				this.traits[row.id] = trait;
			}

			const trait = this.traits[row.id];

			if (row.effectValueType) {
				const effectValue = this.createEffectValue(row);

				if (row.isChoice === 'true') {
					trait.choiceEffects.push(effectValue);
				} else {
					trait.effectValues.push(effectValue);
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

		if (effectValue instanceof TargetedEffectValue) {
			effectValue.targetPropertyName = row.targetProperty;
			effectValue.source = row.id;
		}

		if (effectValue instanceof NumericEffectValue) {
			effectValue.value = Number(row.value);
			effectValue.situationalCondition = row.situationalCondition || null;

			if (row.bonusType) {
				effectValue.type = BonusType[row.bonusType.toUpperCase().replaceAll(' ', '_')];
			}
		}

		return effectValue;
	}

	get(id) {
		return this.traits[id];
	}

	getAlternateTraits(raceName) {
		const prefix = raceName.toLowerCase() + '-';

		return Object.values(this.traits).filter(trait =>
			trait.id.startsWith(prefix) && trait.isAlternate()
		);
	}

}

const racialTraitsRepository = new RacialTraitsRepository();