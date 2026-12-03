class RacialTrait {

	name = '';
	type = null;
	description = '';
	effects = [];
	replaces = [];

	isBase() {
		return this.replaces.length === 0;
	}

	isAlternate() {
		return !this.isBase();
	}
}

const RacialTraitType = {
	FIXED: 'fixed',
	CHOICE: 'choice'
};

class CharacterRacialTrait {

	trait = null;
	choices = [];

	getEffects() {
		if (this.trait.type === RacialTraitType.FIXED) {
			return this.trait.effects;
		}

		return this.choices;
	}

}
