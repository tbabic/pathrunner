class Builder {

	modelClass = null;
	properties = {};

	constructor(modelClass) {
		this.modelClass = modelClass;

		const instance = new modelClass();

		for (const property of Object.keys(instance)) {
			this.properties[property] = instance[property];

			const setterName = 'set' + property.charAt(0).toUpperCase() + property.slice(1);

			this[setterName] = value => {
				this.properties[property] = value;
				return this;
			};
		}
	}

	get() {
		const instance = new this.modelClass();

		for (const property of Object.keys(this.properties)) {
			instance[property] = this.properties[property];
		}

		return instance;
	}

}