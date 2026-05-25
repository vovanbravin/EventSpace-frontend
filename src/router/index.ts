import { createRouter, createWebHistory } from "vue-router";


const router = createRouter({
    history: createWebHistory(),
    routes: [
        {
            path: "/login",
            name: "login",
            component: () => import("@/views/Login.vue")
        },
        {
            path: "/register",
            name: "register",
            component: () => import("@/views/Register.vue")
        },
        {
            path: '/',
            name: 'root',
            component: () => import('@/App.vue')
        }
    ]
})

export default router