import { createRouter, createWebHistory } from '@ionic/vue-router';
import { RouteRecordRaw } from 'vue-router';

const routes: Array<RouteRecordRaw> = [
    {
        path: "",
        redirect: "/negocio"
    },
    {
        path: "/negocio",
        component: () => import("../views/BusinessPage.vue")
    },
    {
        path: "/tecnico",
        component: () => import("../views/AdminPage.vue")
    },
    {
        path: "/kpis",
        component: () => import("../views/KpiPage.vue")
    }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

export default router
