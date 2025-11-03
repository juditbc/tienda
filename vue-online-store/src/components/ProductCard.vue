<template>
  <router-link :to="{ name: 'ProductDetails', params: { id: product.id } }" class="text-decoration-none text-dark">
    <div class="card h-100">
      <img :src="product.image" class="card-img-top" :alt="product.name">
      <div class="card-body">
        <h5 class="card-title">{{ product.name }}</h5>
        <p class="card-text">${{ product.price }}</p>
      </div>
    </div>
  </router-link>
</template>

<script setup>
defineProps({
  product: {
    type: Object,
    required: true
  }
})
</script>