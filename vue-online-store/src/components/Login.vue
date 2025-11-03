<template>
  <div class="row justify-content-center">
    <div class="col-md-6">
      <h1>Login</h1>
      <form @submit.prevent="performLogin">
        <div class="mb-3">
          <label for="username" class="form-label">Username</label>
          <input type="text" class="form-control" id="username" v-model="username">
        </div>
        <div class="mb-3">
          <label for="password" class="form-label">Password</label>
          <input type="password" class="form-control" id="password" v-model="password">
        </div>
        <p v-if="error" class="text-danger">{{ error }}</p>
        <button type="submit" class="btn btn-primary">Login</button>
      </form>
      <p class="mt-3">Hint: Use `test` and `password` to log in.</p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '../stores/user'

const username = ref('')
const password = ref('')
const error = ref(null)
const router = useRouter()
const userStore = useUserStore()

const performLogin = () => {
  const success = userStore.login(username.value, password.value)
  if (success) {
    router.push('/profile')
  } else {
    error.value = 'Invalid username or password.'
  }
}
</script>