class TargetProperty {

	name = '';
	aliases = [];
	bonus = new EffectValueProcessor();

	isTarget(targetedEffectValue) {
		if (!(targetedEffectValue instanceof TargetedEffectValue)) {
			return false;
		}

		if (this.name.toLowerCase() === targetedEffectValue.targetPropertyName.toLowerCase()) {
			return true;
		}

		return this.aliases.includes(targetedEffectValue.targetPropertyName);
	}

	apply(effectValue) {
		this.bonus.apply(effectValue);
	}

	getBonus(conditions = []) {
		return this.bonus.getValue(conditions);
	}

	getConditionalValues() {
		return this.bonus.getConditionalValues();
	}

	remove(effectValue) {
		this.bonus.remove(effectValue);
	}

}