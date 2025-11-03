<template>
  <div class="mt-5">
    <h3>Customer Reviews</h3>
    <div v-if="reviews.length === 0">
      <p>No reviews yet.</p>
    </div>
    <div v-else>
      <div class="card mb-3" v-for="review in reviews" :key="review.author">
        <div class="card-body">
          <h5 class="card-title">{{ review.author }}</h5>
          <p class="card-text">{{ review.text }}</p>
          <p class="card-text"><small class="text-muted">Rating: {{ review.rating }}/5</small></p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  reviews: {
    type: Array,
    required: true
  }
})
</script>