const app = Vue.createApp({

	data() {
		return {
			loading: true
		};
	},

	mounted() {

		//TODO: IMPLEMENT LOADING SPINNER

		RepositoryInitializer.initialize().then(() => {
			this.loading = false;
			console.log("repositories initialized");
		});
	}

});

for (const name in componentRegistry) {
	app.component(name, componentRegistry[name]);
}

app.use(router);
app.mount('#app');

