import { defineStore } from 'pinia'
import blogPosts from '../data/blog.json'

export const useBlogStore = defineStore('blog', {
  state: () => ({
    posts: blogPosts
  }),
  getters: {
    getPostBySlug: (state) => (slug) => {
      return state.posts.find(post => post.slug === slug)
    }
  }
})
