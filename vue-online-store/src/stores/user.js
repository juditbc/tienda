import { defineStore } from 'pinia'

export const useUserStore = defineStore('user', {
  state: () => ({
    user: null, // or load from localStorage
  }),
  getters: {
    isLoggedIn: (state) => !!state.user,
  },
  actions: {
    login(username, password) {
      // In a real app, you'd make an API call here
      if (username === 'test' && password === 'password') {
        this.user = { name: 'Test User', email: 'test@example.com' }
        return true
      }
      return false
    },
    logout() {
      this.user = null
    },
  },
})