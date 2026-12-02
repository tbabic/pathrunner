const app = Vue.createApp({});

for (const name in componentRegistry) {
	app.component(name, componentRegistry[name]);
}

app.use(router);
app.mount('#app');

