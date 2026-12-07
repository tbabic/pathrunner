class AbilityScore extends TargetProperty {

	value = 10;

	constructor(name) {
		super();
		this.name = name;
		this.aliases = ['ABILITIES', 'ABILITY_SCORES'];
	}

	getValue(conditions = []) {
		return this.value + this.getBonus(conditions);
	}

	getModifier(conditions = []) {
		return Math.floor((this.getValue(conditions) - 10) / 2);
	}

	getPointBuyCost() {
		const costs = {
			7: -4,
			8: -2,
			9: -1,
			10: 0,
			11: 1,
			12: 2,
			13: 3,
			14: 5,
			15: 7,
			16: 10,
			17: 13,
			18: 17
		};
	
		return costs[this.value];
	}

}