
export const store = Vue.reactive({
    dark: (() => {
        try {
            return JSON.parse(localStorage.getItem('dark')) ?? false;
        } catch {
            return false;
        }
    })(),

    toggleDark() {
        this.dark = !this.dark;
        localStorage.setItem('dark', JSON.stringify(this.dark));
    },
});

const routes = [
    {
        path: '/',
        component: () => import('./pages/List.js'),
    },
    {
        path: '/leaderboard',
        component: () => import('./pages/Leaderboard.js'),
    },
    {
        path: '/roulette',
        component: () => import('./pages/Roulette.js'),
    },
];

const app = Vue.createApp({
    data() {
        return {
            store,
        };
    },
});

const router = VueRouter.createRouter({
    history: VueRouter.createWebHashHistory(),
    routes,
});

app.use(router);
app.mount('#app');
