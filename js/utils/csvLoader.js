class CsvLoader {

	static async load(path) {
		const response = await fetch(path);

		if (!response.ok) {
			throw new Error('Failed to load ' + path);
		}

		const text = await response.text();
		const lines = text.trim().split(/\r?\n/);
		const headers = lines.shift().split(';');
		const rows = [];

		for (const line of lines) {
			if (!line.trim()) {
				continue;
			}

			const values = line.split(';');
			const row = {};

			for (let i = 0; i < headers.length; i++) {
				row[headers[i].trim()] = values[i].trim();
			}

			rows.push(row);
		}

		return rows;
	}

}