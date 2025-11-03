<template>
  <nav class="navbar navbar-expand-lg navbar-light bg-light">
    <div class="container-fluid">
      <router-link class="navbar-brand" to="/">Elegance</router-link>
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="navbarSupportedContent">
        <ul class="navbar-nav me-auto mb-2 mb-lg-0">
          <li class="nav-item">
            <router-link class="nav-link" to="/products">Productos</router-link>
          </li>
          <li class="nav-item">
            <router-link class="nav-link" to="/blog">Blog</router-link>
          </li>
          <li class="nav-item">
            <router-link class="nav-link" to="/contact">Contacto</router-link>
          </li>
          <li class="nav-item" v-if="userStore.isLoggedIn">
            <router-link class="nav-link" to="/wishlist">Favoritos</router-link>
          </li>
        </ul>
        <form class="d-flex" @submit.prevent>
          <input
            class="form-control me-2"
            type="search"
            placeholder="Buscar"
            aria-label="Buscar"
            :value="productStore.searchTerm"
            @input="productStore.setSearchTerm($event.target.value)"
          >
        </form>
        <router-link to="/cart" class="btn btn-primary ms-2">
          <i class="fas fa-shopping-cart"></i> Carrito ({{ cartStore.itemCount }})
        </router-link>
        <ul class="navbar-nav ms-auto">
          <li class="nav-item" v-if="!userStore.isLoggedIn">
            <router-link class="nav-link" to="/login">Login</router-link>
          </li>
          <li class="nav-item" v-if="userStore.isLoggedIn">
            <router-link class="nav-link" to="/profile">Perfil</router-link>
          </li>
          <li class="nav-item" v-if="userStore.isLoggedIn">
            <a class="nav-link" href="#" @click.prevent="logout">Logout</a>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { useCartStore } from '../stores/cart'
import { useProductStore } from '../stores/products'
import { useUserStore } from '../stores/user'
import { useRouter } from 'vue-router'

const cartStore = useCartStore()
const productStore = useProductStore()
const userStore = useUserStore()
const router = useRouter()

const logout = () => {
  userStore.logout()
  router.push('/login')
}
</script>