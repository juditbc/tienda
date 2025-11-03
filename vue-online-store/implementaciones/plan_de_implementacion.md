# Plan de Implementación: Vue Online Store

## 1. Introducción

Este documento describe el plan de implementación que se siguió para desarrollar la aplicación "Vue Online Store". El desarrollo se llevó a cabo de forma incremental, añadiendo características de manera progresiva para construir una aplicación de comercio electrónico funcional y completa.

## 2. Fases del Desarrollo

### Fase 1: Configuración Inicial y Estructura Básica

1.  **Inicialización del Proyecto:** Se creó un nuevo proyecto de Vue.js 3 utilizando Vite como herramienta de construcción.
2.  **Instalación de Dependencias:** Se añadieron las dependencias principales:
    *   `vue-router` para la gestión de rutas.
    *   `pinia` para la gestión de estado.
    *   `bootstrap` para los estilos base.
3.  **Creación de Componentes Principales:** Se crearon los componentes esenciales para la estructura de la aplicación:
    *   `Navbar.vue`: La barra de navegación superior.
    *   `ProductList.vue`: Para mostrar la lista de productos.
    *   `ProductCard.vue`: Para mostrar un producto individual en la lista.
    *   `ShoppingCart.vue`: El componente del carrito de compras.
4.  **Datos de Muestra:** Se creó el archivo `src/data/products.json` con datos de productos de ejemplo para poder empezar a construir la interfaz.

### Fase 2: Funcionalidades del Catálogo de Productos

1.  **Barra de Búsqueda:** Se implementó una barra de búsqueda en la `Navbar` para permitir a los usuarios filtrar productos por nombre. Se creó un store de Pinia (`products.js`) para gestionar el término de búsqueda.
2.  **Página de Detalles del Producto:** Se creó una ruta dinámica (`/product/:id`) y el componente `ProductDetails.vue` para mostrar información detallada de cada producto.
3.  **Filtro por Categorías:** Se añadió un campo `category` a los datos de los productos y se creó el componente `CategoryNav.vue` para permitir a los usuarios filtrar los productos por categoría.

### Fase 3: Funcionalidades del Carrito y Checkout

1.  **Mejoras en el Carrito:** Se mejoró el carrito de compras para permitir a los usuarios actualizar la cantidad de cada artículo.
2.  **Proceso de Checkout:** Se creó el componente `Checkout.vue` con un formulario de envío y un resumen del pedido. Se añadió una ruta protegida (`/checkout`) para este proceso.

### Fase 4: Autenticación de Usuarios y Funcionalidades Relacionadas

1.  **Autenticación Básica:** Se implementó un sistema de autenticación simulado con un store de Pinia (`user.js`) y los componentes `Login.vue` y `Profile.vue`.
2.  **Rutas Protegidas:** Se añadieron guardias de navegación para proteger rutas que requieren autenticación (ej. `/profile`, `/checkout`).
3.  **Lista de Deseos (Wishlist):** Se creó la funcionalidad de lista de deseos, permitiendo a los usuarios guardar productos para más tarde. Se añadió un store de Pinia (`wishlist.js`) y el componente `Wishlist.vue`.

### Fase 5: Contenido Adicional y Mejoras Generales

1.  **Sistema de Reseñas:** Se añadió la posibilidad de que los usuarios dejen reseñas en los productos. Se crearon los componentes `ProductReviews.vue` y `ReviewForm.vue`.
2.  **Sección de Blog:** Se implementó una sección de blog con una lista de posts y páginas de detalle para cada uno. Se utilizó el archivo `src/data/blog.json` para los datos.
3.  **Página de Contacto:** Se creó una página de contacto (`Contact.vue`) con un formulario y la información de contacto de la tienda.
4.  **Nueva Página de Inicio:** Se diseñó una nueva página de inicio (`Home.vue`) con una sección "hero" y una lista de productos destacados.

## 3. Decisiones de Diseño y Arquitectura

*   **Renderizado en el Servidor (SSR):** Se optó por una arquitectura SSR con Express.js para mejorar el SEO y el rendimiento inicial de la página.
*   **Gestión de Estado Centralizada:** Se utilizó Pinia para centralizar todo el estado de la aplicación, lo que facilita la gestión de los datos y la comunicación entre componentes.
*   **Componentes Reutilizables:** Se diseñaron los componentes de forma que fueran lo más reutilizables posible (ej. `ProductCard.vue`).
*   **Estilos Modulares:** Se utilizaron estilos "scoped" en los componentes de Vue para evitar conflictos de CSS y mantener el código de estilos organizado.
