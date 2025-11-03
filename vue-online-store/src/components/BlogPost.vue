<template>
  <div class="blog-post-page section">
    <div class="container">
      <div class="row">
        <div class="col-md-8 offset-md-2">
          <div v-if="post">
            <h1 class="mb-4">{{ post.title }}</h1>
            <p class="text-muted mb-4">
              Publicado el {{ formatDate(post.date) }} por {{ post.author }}
            </p>
            <div class="post-content" v-html="post.content"></div>
            <router-link to="/blog" class="btn btn-secondary mt-5">Volver al Blog</router-link>
          </div>
          <div v-else>
            <h1 class="text-center">Post no encontrado</h1>
            <p class="text-center">Lo sentimos, el post que buscas no existe.</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useBlogStore } from '../stores/blog'

const route = useRoute()
const blogStore = useBlogStore()

const post = computed(() => {
  return blogStore.getPostBySlug(route.params.slug)
})

function formatDate(dateString) {
  const options = { year: 'numeric', month: 'long', day: 'numeric' }
  return new Date(dateString).toLocaleDateString('es-ES', options)
}
</script>

<style scoped>
.blog-post-page {
  min-height: 80vh;
}

.post-content {
  line-height: 1.8;
  font-size: 1.1rem;
}

.post-content ::v-deep h3 {
  margin-top: 2rem;
  margin-bottom: 1rem;
  font-size: 1.8rem;
}

.post-content ::v-deep p {
  margin-bottom: 1.5rem;
}
</style>
