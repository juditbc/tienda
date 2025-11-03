# Lista de Tareas (TODO)

Esta es una lista de tareas pendientes y posibles mejoras para el proyecto "Vue Online Store".

## Mejoras de Funcionalidad

- [ ] **Paginación de Productos:** Implementar paginación en la lista de productos para mejorar el rendimiento con un gran número de artículos.
- [ ] **Búsqueda Avanzada:** Mejorar la funcionalidad de búsqueda para incluir filtros por precio, valoración, etc.
- [ ] **Imágenes de Productos:** Añadir un carrusel o galería de imágenes en la página de detalles del producto.
- [ ] **Notificaciones:** Añadir notificaciones al usuario al añadir productos al carrito, a la lista de deseos, etc.
- [ ] **Proceso de Pago Real:** Integrar una pasarela de pago real (ej. Stripe, PayPal) en el proceso de checkout.
- [ ] **Gestión de Órdenes:** Permitir a los usuarios ver los detalles de sus pedidos pasados en su perfil.

## Mejoras de UI/UX

- [ ] **Diseño Responsivo:** Revisar y mejorar el diseño responsivo en todos los componentes para garantizar una experiencia óptima en dispositivos móviles.
- [ ] **Animaciones y Transiciones:** Añadir más animaciones y transiciones para hacer la interfaz más fluida y atractiva.
- [ ] **Modo Oscuro:** Implementar un selector para que el usuario pueda cambiar entre un tema claro y uno oscuro.
- [ ] **Accesibilidad (a11y):** Realizar una auditoría de accesibilidad para asegurar que la aplicación sea usable por personas con discapacidades.

## Mejoras de Arquitectura y Código

- [ ] **API Real:** Reemplazar los archivos JSON locales (`products.json`, `blog.json`) por llamadas a una API REST o GraphQL real.
- [ ] **Pruebas Unitarias:** Añadir pruebas unitarias para los componentes y los stores de Pinia para garantizar la calidad del código.
- [ ] **Pruebas End-to-End (E2E):** Configurar pruebas E2E con una herramienta como Cypress o Playwright para probar los flujos de usuario completos.
- [ ] **Optimización de Rendimiento:** Analizar y optimizar el rendimiento de la aplicación, especialmente en el lado del cliente (ej. lazy loading de imágenes).
- [ ] **Variables de Entorno:** Mover las URLs de la API y otras configuraciones a variables de entorno.