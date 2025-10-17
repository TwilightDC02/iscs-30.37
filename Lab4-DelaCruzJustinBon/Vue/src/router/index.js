import { createRouter, createWebHistory } from 'vue-router'
import Dictionary from '../views/Dictionary.vue'
import Posts from '../views/Posts.vue'
import Post from '../views/Post.vue'

// Routes
const routes = [
  { path: '/', component: Dictionary},
  { path: '/posts', component: Posts },
  { path: '/posts/:id', component: Post, props: true }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

export default router