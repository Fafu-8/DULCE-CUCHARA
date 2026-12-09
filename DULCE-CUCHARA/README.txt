# Dulce Cuchara

**Dulce Cuchara** es una aplicación web desarrollada para presentar un catálogo de postres cuchareables, facilitar la consulta de productos y permitir la preparación de pedidos mediante WhatsApp.

El proyecto cuenta con una interfaz adaptable a diferentes dispositivos y un panel administrativo para gestionar los productos y los contactos encargados de atender los pedidos.

## Credenciales de Login Admin

- o	Correo: admin@dulcecuchara.com
- o	Contraseña: Dulce123


## Tecnologías utilizadas

- **HTML5:** estructura de las páginas.
- **CSS3:** diseño visual y adaptación responsive.
- **JavaScript:** funcionalidades, interacciones y gestión de información.
- **LocalStorage:** almacenamiento local de productos y contactos.
- **WhatsApp:** canal externo para la comunicación y gestión de pedidos.

## Estructura del proyecto

```text
Dulce-Cuchara/
│
├── index.html
│
├── pages/
│   ├── catalogo.html
│   ├── detalle.html
│   ├── pedido.html
│   ├── login.html
│   └── admin.html
│
├── css/
│   ├── styles.css
│   ├── header.css
│   ├── home.css
│   ├── catalogo.css
│   ├── carrito.css
│   ├── admin.css
│   ├── responsive.css
│   └── detalle.css
│
├── js/
│   ├── main.js
│   ├── productos.js
│   ├── catalogo.js
│   ├── carrito.js
│   ├── whatsapp.js
│   ├── auth.js
│   ├── admin.js
│   ├── pedido.js
│   ├── detalle.js
│   ├── almacenamiento.js
│   └── contactos-admin.js
│
└── assets/
    └── Imágenes e iconos del proyecto
```

## Funcionalidades principales

### Para los usuarios

- Visualización de la página principal.
- Consulta del catálogo de postres.
- Organización de productos por categorías.
- Búsqueda y filtrado de productos.
- Consulta del detalle de cada postre.
- Visualización de ingredientes, alérgenos, precios y disponibilidad.
- Agregar productos al carrito.
- Modificar cantidades y eliminar productos.
- Cálculo automático del total.
- Preparación de pedidos mediante WhatsApp.

### Para los administradores

- Inicio de sesión administrativo.
- Registro, edición y eliminación de productos.
- Actualización de la disponibilidad de los productos.
- Gestión de productos destacados.
- Registro, edición y eliminación de contactos de WhatsApp.
- Activación y desactivación de vendedores.
- Asignación de categorías a los vendedores.
- Validación para evitar que una categoría tenga más de un vendedor activo.

### Gestión de pedidos por WhatsApp

El sistema permite asignar vendedores a diferentes categorías de productos.

Un vendedor puede atender varias categorías, pero cada categoría debe tener un único vendedor activo.

Cuando el carrito contiene productos correspondientes a diferentes vendedores, el sistema organiza los productos y prepara mensajes independientes para cada uno.

El usuario debe abrir cada enlace y confirmar manualmente el envío del mensaje en WhatsApp.

## Categorías de productos

- Clásicos.
- Tradicionales.
- Frutales.
- Especiales.

## Requisitos para ejecutar el proyecto

- Navegador web actualizado.
- Editor de código, como Visual Studio Code (opcional).
- Extensión Live Server para facilitar la ejecución local (opcional).
- Conexión a Internet para acceder a WhatsApp.

## Instalación y ejecución

1. Descargar o clonar el repositorio del proyecto.
2. Abrir la carpeta `Dulce-Cuchara` en Visual Studio Code.
3. Verificar que se encuentren las carpetas `pages`, `css`, `js` y `assets`.
4. Abrir el archivo `index.html`.
5. Ejecutar el proyecto mediante Live Server o desde un servidor web local.
6. Navegar por las diferentes secciones de la aplicación.

## Almacenamiento de información

El proyecto utiliza LocalStorage para conservar información en el navegador.

Entre los datos almacenados se encuentran:

- Productos administrados.
- Contactos de WhatsApp.
- Información del carrito.

Los datos se conservan en el navegador donde fueron registrados. No existe sincronización automática entre diferentes dispositivos o navegadores.

## Diseño responsive

La aplicación incorpora estilos adaptables para facilitar su visualización en computadores, tabletas y teléfonos móviles.

## Limitaciones conocidas

- No cuenta con una base de datos centralizada.
- La información se almacena localmente en el navegador.
- El inicio de sesión administrativo es una implementación académica de demostración y no ofrece seguridad suficiente para un entorno de producción.
- Los mensajes de WhatsApp requieren confirmación manual por parte del usuario.
- Los datos no se comparten automáticamente entre diferentes dispositivos.

## Información académica

**Proyecto:** Dulce Cuchara  
**Asignatura:** Desarrollo de Software en Equipo - TSPi  
**Tipo de proyecto:** Aplicación web académica.

##  Estado del proyecto

Versión académica funcional con catálogo de productos, filtros, detalles, carrito de compras, preparación de pedidos por WhatsApp y panel administrativo para gestionar productos y contactos.