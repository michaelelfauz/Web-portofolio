import { createRouter, createWebHistory } from 'vue-router'
import Home from '../pages/Home.vue'
import Achievements from '../pages/Achievements.vue'
import Blog from '../pages/Blog.vue'
import Portfolio from '../pages/Portfolio.vue'
import Contact from '../pages/Contact.vue'

const routes = [
  { path: '/', component: Home },
  { path: '/achievements', component: Achievements },
  { path: '/blog', component: Blog },
  { path: '/portfolio', component: Portfolio },
  { path: '/contact', component: Contact },
]

export const router = createRouter({
  history: createWebHistory(),
  routes,
})