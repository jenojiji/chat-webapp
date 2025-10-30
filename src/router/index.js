import { createRouter, createWebHistory } from 'vue-router'
import LoginView from '@/views/LoginView.vue'
import RegisterView from '@/views/RegisterView.vue'
import ChatView from '@/views/ChatView.vue'
import { useMainStore } from '@/stores/mainStore'
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/signin',
      name: 'login',
      component: LoginView,
    },
    {
      path: '/signup',
      name: 'register',
      component: RegisterView,
    },
    {
      path: '/chat',
      name: 'chat',
      component: ChatView,
      beforeEnter: (to, from, next) => {
        if (!useMainStore().user) {
          next({ name: 'login' })
        } else {
          next()
        }
      },
    },
  ],
})

export default router
