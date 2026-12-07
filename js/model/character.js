class Character {

	id = null;
	info = new CharacterInfo();
	race = null;
	abilityScores = new AbilityScores();
	levels = new CharacterLevels();
	traits = [];
	feats = [];
	skills = [];
	savingThrows = null;
	armorClass = null;
	hitPoints = null;
	baseAttackBonus = null;
	combatManeuvers = null;
	initiative = null;
	speed = null;
	attacks = [];
	abilities = [];
	spellcasting = [];
	inventory = [];
	equipment = [];
	effects = [];

	targetProperties = [];

	constructor() {
		this.targetProperties = this.targetProperties.concat(this.abilityScores.toArray());
	}
	
	applyEffect(effect) {
		if (effect.target !== this || this.effects.includes(effect)) {
			return;
		}
	
		for (const effectValue of effect.definition.effectValues) {
			for (const targetProperty of this.targetProperties) {
				if (targetProperty.isTarget(effectValue)) {
					targetProperty.apply(effectValue);
				}
			}
		}
		this.effects.push(effect);
	}

	removeEffect(effect) {
		const index = this.effects.indexOf(effect);

		if (index === -1) {
			return;
		}
	
		for (const effectValue of effect.definition.effectValues) {
			for (const targetProperty of this.targetProperties) {
				if (targetProperty.isTarget(effectValue)) {
					targetProperty.remove(effectValue);
				}
			}
		}

		this.effects.splice(index, 1);
	}


	applyEffects(effects) {
		for (const effect of effects) {
			this.applyEffect(effect);
		}
	}
	
	removeEffects(effects) {
		for (const effect of effects.slice()) {
			this.removeEffect(effect);
		}
	}

	

}