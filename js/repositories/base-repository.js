class BaseRepository {

	constructor() {
		RepositoryInitializer.register(this);
	}

}


class RepositoryInitializer {

	static repositories = [];

	static register(repository) {
		this.repositories.push(repository);
		return repository;
	}

	static async initialize() {
		await Promise.all(
			this.repositories.map(repository => repository.load())
		);
	}

}