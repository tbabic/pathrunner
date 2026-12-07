class EffectValueProcessor {

	bonuses = new StackingProcessor();
	penalties = new StackingProcessor();

	apply(effectValue) {
		if (effectValue instanceof Bonus) {
			this.bonuses.apply(effectValue);
		} else if (effectValue instanceof Penalty) {
			this.penalties.apply(effectValue);
		}
	}

	getValue(conditions = []) {
		return this.bonuses.getValue(conditions)
			+ this.penalties.getValue(conditions);
	}

	getConditionalValues() {
		const result = this.bonuses.getConditionalValues();

		for (const modifier of this.penalties.getConditionalValues()) {
			const existing = result.find(
				current => current.condition === modifier.condition
					&& current.type.name === modifier.type.name
			);

			if (existing) {
				existing.value += modifier.value;
			} else {
				result.push(modifier);
			}
		}

		return result;
	}

	remove(effectValue) {
		if (effectValue instanceof Bonus) {
			this.bonuses.remove(effectValue);
		} else if (effectValue instanceof Penalty) {
			this.penalties.remove(effectValue);
		}
	}

}


