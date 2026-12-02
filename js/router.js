const router = VueRouter.createRouter({
	history: VueRouter.createWebHashHistory(),
	routes: [
		{ path: '/', component: HomeView },
		{ path: '/builder/create-new-character', component: CreateNewCharacterView },
		{ path: '/runner', component: RunnerView }
	]
});