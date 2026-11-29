const router = VueRouter.createRouter({
	history: VueRouter.createWebHashHistory(),
	routes: [
		{ path: '/', component: HomeView },
		{ path: '/builder', component: BuilderView },
		{ path: '/runner', component: RunnerView }
	]
});