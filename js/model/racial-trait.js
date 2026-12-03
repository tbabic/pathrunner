class RacialTrait {

	id = null;
	name = '';
	description = '';
	effects = [];
	choiceEffects = [];
	choiceCount = 0;
	replaces = [];

	isBase() {
		return this.replaces.length === 0;
	}

	isAlternate() {
		return !this.isBase();
	}
}

class CharacterRacialTrait {

	trait = null;
	choices = [];

	getEffects() {
		return this.trait.effects.concat(this.choices);
	}

}
