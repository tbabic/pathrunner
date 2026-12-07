class EffectValueFactory {

	static create(data, source) {
		const classes = {
			Bonus,
			Penalty,
			FixedValue,
			Multiplier,
			DescriptiveEffectValue,
			ClassSkillEffectValue
		};

		if (!Object.hasOwn(classes, data.effectValueType)) {
			throw new Error('Invalid effect value type: ' + data.effectValueType);
		}

		const effectValue = new classes[data.effectValueType]();

		effectValue.description = data.description ?? '';

		if (effectValue instanceof TargetedEffectValue) {
			if (!data.targetPropertyName) {
				throw new Error('Missing target property for: ' + source);
			}

			effectValue.targetPropertyName = data.targetPropertyName;
			effectValue.source = source;
		}

		if (effectValue instanceof NumericEffectValue) {
			if (!Number.isFinite(data.value)) {
				throw new Error('Invalid effect value for: ' + source);
			}

			effectValue.value = data.value;
			effectValue.situationalCondition = data.situationalCondition ?? null;

			if (data.type) {
				const type = Object.values(BonusType).find(
					type => type.name === data.type
				);

				if (!type) {
					throw new Error('Invalid bonus type: ' + data.type);
				}

				effectValue.type = type;
			}

			if (data.stackingRule) {
				effectValue.stackingRule = data.stackingRule;
			}
		}

		return effectValue;
	}

}