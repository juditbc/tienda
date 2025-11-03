import { defineStore } from 'pinia'
import productsData from '../data/products.json'

export const useProductStore = defineStore('products', {
  state: () => ({
    products: productsData,
    searchTerm: '',
    selectedCategory: null,
  }),
  getters: {
    filteredProducts: (state) => {
      let filtered = state.products;

      if (state.searchTerm) {
        return filtered.filter(product =>
          product.name.toLowerCase().includes(state.searchTerm.toLowerCase())
        )
      }

      if (state.selectedCategory) {
        return filtered.filter(product =>
          product.category === state.selectedCategory
        )
      }

      return filtered;
    },
  },
  actions: {
    setSearchTerm(term) {
      this.searchTerm = term
    },
    setSelectedCategory(category) {
      this.selectedCategory = category
    },
    addReview(productId, review) {
      const product = this.products.find(p => p.id === productId)
      if (product) {
        product.reviews.push(review)
      }
    },
  },
})