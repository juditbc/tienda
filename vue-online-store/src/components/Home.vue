<template>
  <div>
    <!-- Hero Section -->
    <section class="hero-section">
      <div class="container text-center">
        <h1 class="display-2">Elegancia Atemporal</h1>
        <p class="lead">Descubre piezas que transcienden las temporadas.</p>
        <router-link to="/products" class="btn btn-light btn-lg mt-4">Explorar la Colección</router-link>
      </div>
    </section>

    <!-- Featured Products Section -->
    <section class="section">
      <div class="container">
        <h2 class="text-center mb-5">Productos Destacados</h2>
        <div class="row">
          <div class="col-md-4 mb-4" v-for="product in featuredProducts" :key="product.id">
            <ProductCard :product="product" />
          </div>
        </div>
      </div>
    </section>

    <!-- Why Choose Us Section -->
    <section class="section bg-light">
      <div class="container">
        <h2 class="text-center mb-5">¿Por Qué Elegirnos?</h2>
        <div class="row text-center">
          <div class="col-md-4 mb-4">
            <div class="feature-item">
              <i class="fas fa-shipping-fast fa-3x mb-3"></i>
              <h3>Envíos Rápidos y Seguros</h3>
              <p>Recibe tus productos en la puerta de tu casa en tiempo récord y con la máxima seguridad.</p>
            </div>
          </div>
          <div class="col-md-4 mb-4">
            <div class="feature-item">
              <i class="fas fa-medal fa-3x mb-3"></i>
              <h3>Calidad Garantizada</h3>
              <p>Seleccionamos solo los mejores materiales y productos para asegurar tu satisfacción.</p>
            </div>
          </div>
          <div class="col-md-4 mb-4">
            <div class="feature-item">
              <i class="fas fa-headset fa-3x mb-3"></i>
              <h3>Soporte 24/7</h3>
              <p>Nuestro equipo de atención al cliente está disponible para ayudarte en cualquier momento.</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Blog Preview Section -->
    <section class="section">
      <div class="container">
        <h2 class="text-center mb-5">Desde Nuestro Blog</h2>
        <p class="text-center lead mb-4">Consejos, tendencias y noticias del mundo del diseño y la calidad.</p>
        <div class="row">
          <!-- Blog post placeholders -->
          <div class="col-md-6 mb-4">
            <div class="card">
              <div class="card-body">
                <h5 class="card-title">Las 5 Tendencias de Diseño para este Otoño</h5>
                <p class="card-text">Descubre qué está de moda y cómo puedes aplicarlo en tu día a día...</p>
                <router-link to="/blog" class="btn btn-secondary">Leer Más</router-link>
              </div>
            </div>
          </div>
          <div class="col-md-6 mb-4">
            <div class="card">
              <div class="card-body">
                <h5 class="card-title">Guía para Elegir el Producto Perfecto</h5>
                <p class="card-text">Te ayudamos a encontrar exactamente lo que necesitas con nuestra guía de compra...</p>
                <router-link to="/blog" class="btn btn-secondary">Leer Más</router-link>
              </div>
            </div>
          </div>
        </div>
        <div class="text-center mt-4">
          <router-link to="/blog" class="btn btn-primary">Visita Nuestro Blog</router-link>
        </div>
      </div>
    </section>

  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useProductStore } from '../stores/products'
import ProductCard from './ProductCard.vue'

const productStore = useProductStore()

const featuredProducts = computed(() => {
  // For now, just feature the first 3 products
  return productStore.products.slice(0, 3)
})
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Lora:wght@400;700&family=Montserrat:wght@300;400;700&display=swap');

.hero-section {
  position: relative;
  background: url('https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2070&auto=format&fit=crop') center center/cover no-repeat;
  padding: 150px 0;
  color: white;
}

.hero-section::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.4);
  z-index: 1;
}

.hero-section .container {
  position: relative;
  z-index: 2;
}

.hero-section .display-2 {
  font-family: 'Lora', serif;
  font-weight: 700;
  font-size: 5rem;
  color: white;
  text-shadow: 2px 2px 8px rgba(0,0,0,0.6);
  animation: fadeInDown 1s ease-out;
}

.hero-section .lead {
  font-family: 'Montserrat', sans-serif;
  font-weight: 300;
  font-size: 1.8rem;
  margin-bottom: 30px;
  animation: fadeInUp 1s ease-out 0.5s;
  animation-fill-mode: both;
}

.btn-light {
    font-weight: 700;
    padding: 12px 30px;
    transition: all 0.3s ease;
    animation: fadeInUp 1s ease-out 1s;
    animation-fill-mode: both;
}

.btn-light:hover {
    background-color: transparent;
    color: white;
    border-color: white;
}

@keyframes fadeInDown {
  from { opacity: 0; transform: translateY(-20px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

.bg-light {
  background-color: #f8f9fa !important;
}

.feature-item i {
  color: var(--secondary-color);
}

.feature-item h3 {
  margin-top: 1rem;
  font-size: 1.5rem;
}

.btn-secondary {
    background-color: var(--text-color);
    color: white;
}

.btn-secondary:hover {
    background-color: var(--primary-color);
}
</style>