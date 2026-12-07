class RacialTrait {

	id = null;
	name = '';
	description = '';
	effectValues = [];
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

	character = null;
	trait = null;
	choices = [];
	effect = null;

	getEffectValues() {
		return this.trait.effectValues.concat(
			this.choices.filter(choice => choice)
		);
	}

	applyTo(character) {
		if (this.character !== null) {
			return;
		}

		const definition = new EffectDefinition();
		definition.name = this.trait.name;
		definition.description = this.trait.description;
		definition.effectValues = this.getEffectValues();

		this.effect = new Effect();
		this.effect.definition = definition;
		this.effect.target = character;

		character.applyEffect(this.effect);
		this.character = character;
	}

	removeFrom(character) {
		if (this.character !== character) {
			return;
		}

		character.removeEffect(this.effect);
		this.effect = null;
		this.character = null;
	}

	setChoices(choices) {
		const character = this.character;
	
		if (character !== null) {
			this.removeFrom(character);
		}
	
		this.choices = choices;
	
		if (character !== null) {
			this.applyTo(character);
		}
	}

}
