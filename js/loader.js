console.log("running loader")
async function loadScripts(paths) {
	for (const path of paths) {
		await new Promise((resolve, reject) => {
			const script = document.createElement('script');
			script.src = path;
			script.onload = resolve;
			script.onerror = reject;
			document.head.appendChild(script);
		});
	}
};


loadScripts(ManifestScripts)
	.then(() => loadScripts(['js/router.js', 'js/app.js']))
	.catch(console.error);


const componentRegistry = {};

function registerComponent(name, component) {
	componentRegistry[name] = component;
	return component;
}