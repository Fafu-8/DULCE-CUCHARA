
# 📋 Changelog - Dulce Cuchara

Registro de cambios, mejoras y nuevas funcionalidades implementadas en la aplicación.

---

## 🚀 Ampliación de funcionalidades administrativas y gestión de pedidos

### ✨ Nuevas funcionalidades

- Incorporación del módulo de almacenamiento local mediante `almacenamiento.js`.
- Implementación del sistema de autenticación administrativa mediante `auth.js`.
- Incorporación del módulo de gestión de contactos mediante `contactos-admin.js`.
- Implementación de mecanismos para conservar productos y contactos utilizando LocalStorage.

### ⚙️ Mejoras administrativas

- Ampliación de las funcionalidades del panel administrativo.
- Gestión completa de productos: registro, edición y eliminación.
- Actualización de disponibilidad de productos.
- Administración de productos destacados.
- Gestión de vendedores y contactos de WhatsApp.
- Asignación de vendedores a categorías de productos.
- Validación de asignaciones para evitar vendedores activos duplicados en una misma categoría.

### 📲 Mejoras en la gestión de pedidos

- Organización de pedidos según el vendedor asignado.
- Agrupación automática de productos por vendedor.
- Generación de mensajes independientes para cada vendedor.
- Cálculo de cantidades y subtotales por pedido.
- Generación de enlaces directos para gestionar los pedidos mediante WhatsApp.

### 🎨 Mejoras de interfaz

- Ampliación de los estilos del panel administrativo.
- Ajustes en los estilos del carrito de compras.
- Actualizaciones en la adaptación responsive.
- Mejoras en la presentación de las secciones administrativas.

### 📚 Documentación y organización

- Actualización de la documentación principal.
- Incorporación de instrucciones adicionales de acceso.
- Creación de `README.txt` con información complementaria.
- Incorporación de nuevos módulos JavaScript.
- Sustitución del archivo `aunth.js` por `auth.js`.

---

## 📝 Consideraciones

La aplicación mantiene su arquitectura basada en HTML, CSS y JavaScript, utilizando LocalStorage como mecanismo de almacenamiento local.

Las funcionalidades de gestión y los datos almacenados dependen del navegador en el que se ejecuta la aplicación.
