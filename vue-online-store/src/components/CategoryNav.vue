<template>
  <div class="list-group">
    <button
      type="button"
      class="list-group-item list-group-item-action"
      :class="{ active: !productStore.selectedCategory }"
      @click="productStore.setSelectedCategory(null)"
    >
      All Categories
    </button>
    <button
      type="button"
      class="list-group-item list-group-item-action"
      v-for="category in categories"
      :key="category"
      :class="{ active: category === productStore.selectedCategory }"
      @click="productStore.setSelectedCategory(category)"
    >
      {{ category }}
    </button>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useProductStore } from '../stores/products'

const productStore = useProductStore()

const categories = computed(() => {
  const categories = productStore.products.map(p => p.category)
  return [...new Set(categories)]
})
</script>