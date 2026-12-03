

import { createRouter, createWebHashHistory } from 'vue-router'
import Dashboard from '../components/Dashboard.vue'
import Ejemplo1 from '../components/Ejemplo1.vue'
import Ejemplo2 from '../components/Ejemplo2.vue'





export const links = [
    {name: 'Ejemplo 1', to:"/ejemplo1", component:Ejemplo1},
    {name: 'Ejemplo 2', to:"/ejemplo2", component:Ejemplo2}
]


export const router = createRouter({
    history: createWebHashHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: '/',
            name: 'home',
            component: Dashboard,
            children: [
                ...links.map(route => ({
                    path: `${route.to}`,
                    name: route.name,
                    component: route.component
                }))
            ]

        }
    ]

})