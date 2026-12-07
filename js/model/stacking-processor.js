class StackingProcessor {

	types = new Map();

	apply(effectValue) {
		const type = effectValue.type.name;

		if (!this.types.has(type)) {
			this.types.set(type, new TypeStackingProcessor());
		}

		this.types.get(type).apply(effectValue);
	}

	getValue(conditions = []) {
		let total = 0;

		for (const processor of this.types.values()) {
			total += processor.getValue(conditions);
		}

		return total;
	}

	getConditionalValues() {
		let result = [];

		for (const processor of this.types.values()) {
			result = result.concat(processor.getConditionalValues());
		}

		return result;
	}

	remove(effectValue) {
		const type = effectValue.type.name;
		const processor = this.types.get(type);
	
		if (!processor) {
			return;
		}
	
		processor.remove(effectValue);
	
		if (processor.isEmpty()) {
			this.types.delete(type);
		}
	}


}

class SourceStackingProcessor {

	effectValues = [];

	apply(effectValue) {
		this.effectValues.push(effectValue);
	}

	getStrongestEffect(conditions = []) {
		let strongest = null;

		for (const effectValue of this.effectValues) {
			if (effectValue.situationalCondition
				&& !conditions.includes(effectValue.situationalCondition)) {
				continue;
			}

			if (!strongest || Math.abs(effectValue.value) > Math.abs(strongest.value)) {
				strongest = effectValue;
			}
		}

		return strongest;
	}

	getConditions() {
		const conditions = new Set();

		for (const effectValue of this.effectValues) {
			if (effectValue.situationalCondition) {
				conditions.add(effectValue.situationalCondition);
			}
		}

		return conditions;
	}

	remove(effectValue) {
		const index = this.effectValues.indexOf(effectValue);
	
		if (index !== -1) {
			this.effectValues.splice(index, 1);
		}
	}
	
	isEmpty() {
		return this.effectValues.length === 0;
	}

}

class TypeStackingProcessor {

	type = null;
	sources = new Map();

	apply(effectValue) {
		if (!effectValue.source) {
			throw new Error('Effect source is missing.');
		}

		this.type = effectValue.type;

		const source = effectValue.source;

		if (!this.sources.has(source)) {
			this.sources.set(source, new SourceStackingProcessor());
		}

		this.sources.get(source).apply(effectValue);
	}

	getValue(conditions = []) {
		let stacking = 0;
		let nonStacking = 0;
		let exclusive = 0;

		for (const processor of this.sources.values()) {
			const effectValue = processor.getStrongestEffect(conditions);

			if (!effectValue) {
				continue;
			}

			if (effectValue.isStacking()) {
				stacking += effectValue.value;
			} else if (effectValue.stackingRule === StackingRule.DEFAULT) {
				if (Math.abs(effectValue.value) > Math.abs(nonStacking)) {
					nonStacking = effectValue.value;
				}
			} else {
				if (Math.abs(effectValue.value) > Math.abs(exclusive)) {
					exclusive = effectValue.value;
				}
			}
		}

		const combined = stacking + nonStacking;

		return Math.abs(exclusive) > Math.abs(combined)
			? exclusive
			: combined;
	}

	getConditions() {
		const conditions = new Set();

		for (const processor of this.sources.values()) {
			for (const condition of processor.getConditions()) {
				conditions.add(condition);
			}
		}

		return conditions;
	}

	getConditionalValues() {
		const result = [];
		const baseValue = this.getValue();

		for (const condition of this.getConditions()) {
			const modifier = new ConditionalModifier();

			modifier.condition = condition;
			modifier.type = this.type;
			modifier.value = this.getValue([condition]) - baseValue;

			result.push(modifier);
		}

		return result;
	}

	remove(effectValue) {
		const processor = this.sources.get(effectValue.source);
	
		if (!processor) {
			return;
		}
	
		processor.remove(effectValue);
	
		if (processor.isEmpty()) {
			this.sources.delete(effectValue.source);
		}
	}
	
	isEmpty() {
		return this.sources.size === 0;
	}

}

class ConditionalModifier {

	condition = null;
	type = BonusType.UNTYPED;
	value = 0;

}