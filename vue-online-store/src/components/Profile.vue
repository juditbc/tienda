<template>
  <div class="profile-page section">
    <div class="container">
      <h1 class="text-center mb-5">Tu Espacio Personal</h1>
      <div class="row">
        <!-- Sidebar Navigation -->
        <div class="col-lg-3">
          <div class="card shadow-sm mb-4">
            <div class="card-body">
              <div class="list-group list-group-flush">
                <a href="#" class="list-group-item list-group-item-action" :class="{ active: activeTab === 'profile' }" @click.prevent="activeTab = 'profile'">
                  <i class="fas fa-user me-2"></i> Mi Perfil
                </a>
                <a href="#" class="list-group-item list-group-item-action" :class="{ active: activeTab === 'orders' }" @click.prevent="activeTab = 'orders'">
                  <i class="fas fa-box me-2"></i> Mis Pedidos
                </a>
                <a href="#" class="list-group-item list-group-item-action text-danger" @click.prevent="logout">
                  <i class="fas fa-sign-out-alt me-2"></i> Cerrar Sesión
                </a>
              </div>
            </div>
          </div>
        </div>

        <!-- Content Area -->
        <div class="col-lg-9">
          <transition name="fade" mode="out-in">
            <div :key="activeTab">
              <!-- Profile Information -->
              <div v-if="activeTab === 'profile'" class="card shadow-sm">
                <div class="card-body">
                  <h2 class="mb-4 font-weight-bold">Información de la Cuenta</h2>
                  <div v-if="userStore.isLoggedIn" class="d-flex align-items-center">
                    <img :src="`https://i.pravatar.cc/150?u=${userStore.user.email}`" alt="Avatar" class="rounded-circle me-4" width="100" height="100">
                    <div>
                      <p><strong>Nombre:</strong> {{ userStore.user.name }}</p>
                      <p><strong>Email:</strong> {{ userStore.user.email }}</p>
                      <p><strong>Dirección de envío:</strong> Av. Principal 123, Ciudad (Dato de ejemplo)</p>
                      <button class="btn btn-primary mt-3">
                        <i class="fas fa-pencil-alt me-2"></i>Editar Perfil
                      </button>
                    </div>
                  </div>
                  <div v-else>
                    <p>No has iniciado sesión.</p>
                  </div>
                </div>
              </div>

              <!-- Order History -->
              <div v-if="activeTab === 'orders'" class="card shadow-sm">
                <div class="card-body">
                  <h2 class="mb-4 font-weight-bold">Historial de Pedidos</h2>
                  <div v-if="orders.length" class="order-history">
                    <div class="order-item" v-for="order in orders" :key="order.id">
                      <div class="order-details">
                        <h5>Pedido #{{ order.id }}</h5>
                        <p class="mb-1"><strong>Fecha:</strong> {{ order.date }}</p>
                        <p class="mb-1"><strong>Total:</strong> ${{ order.total.toFixed(2) }}</p>
                        <p class="mb-0"><strong>Estado:</strong> <span class="badge" :class="getStatusClass(order.status)">{{ order.status }}</span></p>
                      </div>
                      <div class="order-actions">
                        <button class="btn btn-sm btn-outline-primary">
                          <i class="fas fa-eye me-2"></i>Ver Detalles
                        </button>
                      </div>
                    </div>
                  </div>
                  <p v-else class="text-center text-muted mt-4">No tienes pedidos todavía.</p>
                </div>
              </div>
            </div>
          </transition>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useUserStore } from '../stores/user'
import { useRouter } from 'vue-router'

const userStore = useUserStore()
const router = useRouter()
const activeTab = ref('profile')

// Placeholder data for orders
const orders = ref([
  { id: '789123', date: '2025-10-15', total: 125.50, status: 'Entregado' },
  { id: '456789', date: '2025-09-28', total: 89.99, status: 'En Camino' },
  { id: '123456', date: '2025-08-12', total: 210.00, status: 'Cancelado' }
])

const logout = () => {
  userStore.logout()
  router.push('/login')
}

function getStatusClass(status) {
  switch (status) {
    case 'Entregado': return 'bg-success'
    case 'En Camino': return 'bg-info'
    case 'Cancelado': return 'bg-danger'
    default: return 'bg-secondary'
  }
}
</script>

<style scoped>
.profile-page {
  min-height: 80vh;
  background-color: #f8f9fa;
}

.list-group-item.active {
  background-color: var(--primary-color);
  border-color: var(--primary-color);
  color: white;
}

.list-group-item-action:hover {
  background-color: #f1f1f1;
}

.card {
  border: none;
  transition: all 0.3s ease-in-out;
}

.card-body {
  padding: 2rem;
}

.order-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem;
  border-bottom: 1px solid #eee;
  transition: background-color 0.2s ease;
}

.order-item:last-child {
  border-bottom: none;
}

.order-item:hover {
  background-color: #fafafa;
}

.badge {
  font-size: 0.9em;
  padding: 0.5em 0.8em;
}

.fade-enter-active, .fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from, .fade-leave-to {
  opacity: 0;
}

.btn-primary {
  background-color: var(--primary-color);
  border-color: var(--primary-color);
}

.btn-primary:hover {
  background-color: darken(var(--primary-color), 10%);
  border-color: darken(var(--primary-color), 10%);
}
</style>
