import { createRouter, createWebHistory } from 'vue-router'
import Structure from '@/Views/Structure/Structure.vue'
import Telegram from '@/Views/Modules/Telegram.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: Structure,
      children: [
        {
          path: 'telegram',
          name: 'Telegram',
          component: Telegram
        }
      ]
    }
  ],
})

export default router
