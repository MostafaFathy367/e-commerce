import Home from '@/views/Home.vue'
import ProductDetails from '@/views/ProductDetails.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "",
      component: Home,
    },
    { path: '/product/:id', component: ProductDetails },
    { path: '/cart', component: () => import('../views/CartView.vue') }
  ],
})

export default router
