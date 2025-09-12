import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import AppViews from '@/views/AppViews.vue'
import Login from '@/views/Login.vue'
import Inscription from '@/views/Inscription.vue'
import AddViews from '@/views/AddViews.vue'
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
      name: 'pro',
      component: AppViews,
    },
          {
      path: '/produits/categories/:cat',
      name: 'produits',
      component: AppViews,
       props: true, //  permet de recevoir `cat` comme prop dans AppViews

    },

          {
      path: '/produits/details/:id',
      name: 'addviews',
      component: AddViews,
      props:true,
    },
        {
      path: '/inscription',
      name: 'inscription',
      component: Inscription,
    },
   
        {
      path: '/login',
      name: 'login',
      component: Login,
    },
    
  ],
})

export default router
