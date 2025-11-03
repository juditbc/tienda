import { createRouter as _createRouter, createWebHistory, createMemoryHistory } from 'vue-router'
import Home from '../components/Home.vue'
import ProductList from '../components/ProductList.vue'
import ShoppingCart from '../components/ShoppingCart.vue'
import ProductDetails from '../components/ProductDetails.vue'
import Login from '../components/Login.vue'
import Profile from '../components/Profile.vue'
import Checkout from '../components/Checkout.vue'
import Wishlist from '../components/Wishlist.vue'
import Contact from '../components/Contact.vue'
import { useUserStore } from '../stores/user'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/products',
    name: 'ProductList',
    component: ProductList
  },
  {
    path: '/cart',
    name: 'ShoppingCart',
    component: ShoppingCart
  },
  {
    path: '/product/:id',
    name: 'ProductDetails',
    component: ProductDetails,
    props: true
  },
  {
    path: '/login',
    name: 'Login',
    component: Login
  },
  {
    path: '/profile',
    name: 'Profile',
    component: Profile,
    meta: { requiresAuth: true }
  },
  {
    path: '/checkout',
    name: 'Checkout',
    component: Checkout,
    meta: { requiresAuth: true }
  },
  {
    path: '/wishlist',
    name: 'Wishlist',
    component: Wishlist,
    meta: { requiresAuth: true }
  },
  {
    path: '/contact',
    name: 'Contact',
    component: Contact
  },
  {
    path: '/blog',
    name: 'Blog',
    component: () => import('../components/Blog.vue')
  },
  {
    path: '/blog/:slug',
    name: 'BlogPost',
    component: () => import('../components/BlogPost.vue')
  }
]

export function createRouter() {
  const router = _createRouter({
    // use appropriate history implementation for server/client
    // import.meta.env.SSR is injected by Vite.
    history: import.meta.env.SSR ? createMemoryHistory() : createWebHistory(),
    routes
  })

  // The user store is not available here at creation time on the server.
  // We will need to handle the navigation guard differently.
  // We will move this logic to the entry-server.js and entry-client.js
  // router.beforeEach((to, from, next) => {
  //   const userStore = useUserStore()
  //   if (to.meta.requiresAuth && !userStore.isLoggedIn) {
  //     next({ name: 'Login' })
  //   } else {
  //     next()
  //   }
  // })

  return router
}