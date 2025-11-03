<template>
  <div class="mt-5">
    <h3>Leave a Review</h3>
    <form @submit.prevent="submitReview">
      <div class="mb-3">
        <label for="author" class="form-label">Your Name</label>
        <input type="text" class="form-control" id="author" v-model="review.author" required>
      </div>
      <div class="mb-3">
        <label for="rating" class="form-label">Rating</label>
        <select class="form-select" id="rating" v-model.number="review.rating" required>
          <option>5</option>
          <option>4</option>
          <option>3</option>
          <option>2</option>
          <option>1</option>
        </select>
      </div>
      <div class="mb-3">
        <label for="text" class="form-label">Review</label>
        <textarea class="form-control" id="text" rows="3" v-model="review.text" required></textarea>
      </div>
      <button type="submit" class="btn btn-primary">Submit Review</button>
    </form>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useProductStore } from '../stores/products'

const props = defineProps({
  productId: {
    type: Number,
    required: true
  }
})

const productStore = useProductStore()

const review = ref({
  author: '',
  rating: 5,
  text: ''
})

const submitReview = () => {
  productStore.addReview(props.productId, { ...review.value })
  review.value.author = ''
  review.value.rating = 5
  review.value.text = ''
}
</script>