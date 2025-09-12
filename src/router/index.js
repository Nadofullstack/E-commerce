import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import AppViews from '@/views/AppViews.vue'
import Login from '@/views/Login.vue'
import Payements from '@/views/Payements.vue'
import Inscription from '@/views/Inscription.vue'
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
      {
      path: '/produits',
      name: 'produits',
      component: AppViews,
    },
        {
      path: '/inscription',
      name: 'inscription',
      component: Inscription,
    },
        {
      path: '/payement',
      name: 'payement',
      component: Payements,
    },
        {
      path: '/login',
      name: 'login',
      component: Login,
    },
    
  ],
})

export default router
