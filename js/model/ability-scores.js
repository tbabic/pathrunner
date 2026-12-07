class AbilityScores {

	strength = new AbilityScore("strength");
	dexterity = new AbilityScore("dexterity");
	constitution = new AbilityScore("constitution");
	intelligence = new AbilityScore("intelligence");
	wisdom = new AbilityScore("wisdom");
	charisma = new AbilityScore("charisma");

	toArray() {
		return [this.strength, this.dexterity, this.constitution, this.intelligence, this.wisdom, this.charisma];
	}

	getPointBuyCost() {
		let cost = 0;
		for (const ability of this.toArray()) {
			cost += ability.getPointBuyCost();
		}
		return cost;
	}

}
