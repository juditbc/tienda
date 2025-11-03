<template>
  <div>
    <h1>My Wishlist</h1>
    <div v-if="wishlistStore.items.length === 0">
      <p>Your wishlist is empty.</p>
    </div>
    <div v-else>
      <div class="row">
        <div class="col-md-4 mb-4" v-for="item in wishlistStore.items" :key="item.id">
          <div class="card h-100">
            <img :src="item.image" class="card-img-top" :alt="item.name">
            <div class="card-body">
              <h5 class="card-title">{{ item.name }}</h5>
              <p class="card-text">${{ item.price }}</p>
              <button @click="removeFromWishlist(item.id)" class="btn btn-danger">Remove</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useWishlistStore } from '../stores/wishlist'
const wishlistStore = useWishlistStore()

const removeFromWishlist = (productId) => {
  wishlistStore.removeFromWishlist(productId)
}
</script>