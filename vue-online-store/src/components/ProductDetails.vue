<template>
  <div v-if="product">
    <div class="row">
      <div class="col-md-6">
        <img :src="product.image" class="img-fluid" :alt="product.name">
      </div>
      <div class="col-md-6">
        <h1>{{ product.name }}</h1>
        <p class="lead">A detailed description of the product will go here. Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        <h3>${{ product.price }}</h3>
        <button @click="addToCart" class="btn btn-primary">Add to Cart</button>
        <button @click="addToWishlist" class="btn btn-outline-primary ms-2">Add to Wishlist</button>
      </div>
    </div>
    <ProductReviews :reviews="product.reviews" />
    <ReviewForm :productId="product.id" />
  </div>
  <div v-else>
    <p>Product not found.</p>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useProductStore } from '../stores/products'
import { useCartStore } from '../stores/cart'
import { useWishlistStore } from '../stores/wishlist'
import ProductReviews from './ProductReviews.vue'
import ReviewForm from './ReviewForm.vue'

const props = defineProps({
  id: {
    type: String,
    required: true
  }
})

const productStore = useProductStore()
const cartStore = useCartStore()
const wishlistStore = useWishlistStore()

const product = computed(() => {
  return productStore.products.find(p => p.id === parseInt(props.id))
})

const addToCart = () => {
  if (product.value) {
    cartStore.addToCart(product.value)
  }
}

const addToWishlist = () => {
  if (product.value) {
    wishlistStore.addToWishlist(product.value)
  }
}
</script>