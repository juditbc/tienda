<template>
  <div>
    <h1>Shopping Cart</h1>
    <div v-if="cartStore.items.length === 0">
      <p>Your cart is empty.</p>
    </div>
    <div v-else>
      <ul class="list-group">
        <li class="list-group-item" v-for="item in cartStore.items" :key="item.id">
          <div class="d-flex justify-content-between align-items-center">
            <div>
              <h5>{{ item.name }}</h5>
              <p>${{ item.price }}</p>
            </div>
            <div class="d-flex align-items-center">
              <button @click="updateQuantity(item.id, item.quantity - 1)" class="btn btn-sm btn-secondary me-2">-</button>
              <span>{{ item.quantity }}</span>
              <button @click="updateQuantity(item.id, item.quantity + 1)" class="btn btn-sm btn-secondary ms-2">+</button>
              <button @click="removeFromCart(item.id)" class="btn btn-danger ms-4">Remove</button>
            </div>
          </div>
        </li>
      </ul>
      <div class="mt-3 d-flex justify-content-between align-items-center">
        <h4>Total: ${{ cartStore.totalPrice }}</h4>
        <router-link to="/checkout" class="btn btn-success">Checkout</router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useCartStore } from '../stores/cart'
const cartStore = useCartStore()

const removeFromCart = (productId) => {
  cartStore.removeFromCart(productId)
}

const updateQuantity = (productId, quantity) => {
  if (quantity < 1) {
    removeFromCart(productId)
  } else {
    cartStore.updateQuantity(productId, quantity)
  }
}
</script>