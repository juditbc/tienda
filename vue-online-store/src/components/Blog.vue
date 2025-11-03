<template>
  <div class="blog-page section">
    <div class="container">
      <h1 class="text-center mb-5">Nuestro Blog</h1>
      <div class="row">
        <div class="col-md-8 offset-md-2">
          <div v-for="post in posts" :key="post.id" class="card mb-4">
            <div class="card-body">
              <h2 class="card-title">{{ post.title }}</h2>
              <p class="text-muted">
                Publicado el {{ formatDate(post.date) }} por {{ post.author }}
              </p>
              <p class="card-text">{{ post.excerpt }}</p>
              <router-link :to="'/blog/' + post.slug" class="btn btn-primary">Leer Más</router-link>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useBlogStore } from '../stores/blog'

const blogStore = useBlogStore()
const posts = blogStore.posts

function formatDate(dateString) {
  const options = { year: 'numeric', month: 'long', day: 'numeric' }
  return new Date(dateString).toLocaleDateString('es-ES', options)
}
</script>

<style scoped>
.blog-page {
  min-height: 80vh;
}

.card-title {
  color: var(--primary-color);
  font-size: 2rem;
}

.card:hover {
  transform: none;
  box-shadow: var(--box-shadow);
}
</style>
