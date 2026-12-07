class CharacterLevels {

	levels = [];
	classLevels = new Map();

	getLevel() {
		return this.levels.length;
	}

	getClassLevel(characterClass) {
		return this.classLevels.get(characterClass.id) || 0;
	}

	addLevel(level) {
		this.levels.push(level);

		const characterClass = level.characterClass;
		const classLevel = this.getClassLevel(characterClass);

		this.classLevels.set(characterClass.id, classLevel + 1);
	}

}

class CharacterLevel {
	characterClass = null;
}