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


const PriorityScripts = [
	'js/model/effect-target.js',
	'js/model/target-property.js',
	'js/model/creature.js',
	'js/model/effect-value.js'
];

const RemainingScripts = ManifestScripts.filter(path => !PriorityScripts.includes(path));

loadScripts(PriorityScripts)
.then(() =>loadScripts(RemainingScripts))
.then(() => loadScripts(['js/router.js', 'js/app.js']))
.catch(console.error);


const componentRegistry = {};

function registerComponent(name, component) {
	componentRegistry[name] = component;
	return component;
}