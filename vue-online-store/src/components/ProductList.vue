<template>
  <div>
    <h1>Products</h1>
    <div class="row">
      <div class="col-md-3">
        <CategoryNav />
      </div>
      <div class="col-md-9">
        <div class="row">
          <div class="col-md-4 mb-4" v-for="product in productStore.filteredProducts" :key="product.id">
            <ProductCard :product="product" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import ProductCard from './ProductCard.vue'
import CategoryNav from './CategoryNav.vue'
import { useProductStore } from '../stores/products'
const productStore = useProductStore()
</script>