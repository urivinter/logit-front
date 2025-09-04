// src/router/index.js

import { createRouter, createWebHistory } from 'vue-router'
// 1. Make sure it's importing HomeView from the correct path.
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      // 2. This tells the app: when the user is at the main URL ('/'),
      //    show the HomeView component.
      path: '/',
      name: 'home',
      component: HomeView
    },
    {
      path: '/about',
      name: 'about',
      // route level code-splitting
      // this generates a separate chunk (About.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: () => import('../views/AboutView.vue')
    }
  ]
})

export default router
