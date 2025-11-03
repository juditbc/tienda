<template>
  <div>
    <h1>Checkout</h1>
    <div v-if="!cartStore.items.length">
      <p>Your cart is empty. Nothing to check out.</p>
    </div>
    <div v-else>
      <div class="row">
        <div class="col-md-8">
          <h3>Shipping Information</h3>
          <form @submit.prevent="placeOrder">
            <div class="mb-3">
              <label for="name" class="form-label">Full Name</label>
              <input type="text" class="form-control" id="name" v-model="shipping.name" required>
            </div>
            <div class="mb-3">
              <label for="address" class="form-label">Address</label>
              <input type="text" class="form-control" id="address" v-model="shipping.address" required>
            </div>
            <button type="submit" class="btn btn-primary">Place Order</button>
          </form>
        </div>
        <div class="col-md-4">
          <h3>Order Summary</h3>
          <ul class="list-group mb-3">
            <li class="list-group-item d-flex justify-content-between" v-for="item in cartStore.items" :key="item.id">
              <span>{{ item.name }} (x{{ item.quantity }})</span>
              <strong>${{ item.price * item.quantity }}</strong>
            </li>
            <li class="list-group-item d-flex justify-content-between">
              <span>Total (USD)</span>
              <strong>${{ cartStore.totalPrice }}</strong>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '../stores/cart'

const shipping = ref({
  name: '',
  address: ''
})

const cartStore = useCartStore()
const router = useRouter()

const placeOrder = () => {
  // In a real app, you would process the payment here.
  alert('Order placed successfully!')
  cartStore.clearCart()
  router.push('/')
}
</script>