
# 🍰 Dulce Cuchara

**Dulce Cuchara** es una aplicación web diseñada para ofrecer un catálogo digital de postres cuchareables, facilitar la consulta de productos y simplificar la preparación de pedidos mediante WhatsApp.

La aplicación cuenta con una interfaz intuitiva y adaptable a diferentes dispositivos, además de un panel administrativo que permite gestionar productos, disponibilidad y contactos encargados de atender los pedidos.

---

## ✨ Características principales

### 🛍️ Experiencia del usuario

- Página principal con presentación de la marca.
- Catálogo digital de postres.
- Clasificación de productos por categorías.
- Búsqueda y filtrado de productos.
- Consulta de detalles, ingredientes, alérgenos y precios.
- Visualización de disponibilidad de productos.
- Carrito de compras interactivo.
- Modificación de cantidades y eliminación de productos.
- Cálculo automático del valor total del pedido.

### ⚙️ Panel administrativo

- Sistema de inicio y cierre de sesión administrativo.
- Registro, edición y eliminación de productos.
- Actualización de disponibilidad.
- Gestión de productos destacados.
- Administración de contactos de WhatsApp.
- Registro, edición y eliminación de vendedores.
- Activación y desactivación de contactos.
- Asignación de categorías a los vendedores.
- Validación de asignaciones para evitar duplicidad de vendedores activos por categoría.

### 📲 Gestión de pedidos mediante WhatsApp

Una de las funcionalidades principales consiste en organizar los pedidos según los vendedores asignados a cada categoría.

El sistema permite:

- Identificar los vendedores correspondientes a los productos del carrito.
- Agrupar los productos según el vendedor asignado.
- Generar mensajes independientes para cada vendedor.
- Calcular cantidades y subtotales.
- Preparar enlaces directos para abrir las conversaciones en WhatsApp.

El envío de los mensajes debe ser confirmado manualmente por el usuario desde WhatsApp.

---

## 🧁 Categorías de productos

La aplicación organiza su catálogo en las siguientes categorías:

- Clásicos.
- Tradicionales.
- Frutales.
- Especiales.

---

## 🛠️ Tecnologías utilizadas

| Tecnología | Función |
|---|---|
| HTML5 | Estructura de las páginas web. |
| CSS3 | Diseño, estilos y adaptación responsive. |
| JavaScript | Lógica, interacciones y funcionalidades. |
| LocalStorage | Almacenamiento local de productos, contactos y carrito. |
| WhatsApp | Comunicación y gestión de pedidos. |

---

## 📁 Estructura del proyecto

```text
DULCE-CUCHARA/
│
├── assets/
│   ├── icons/
│   └── images/
│       ├── banners/
│       ├── logo/
│       └── productos/
│
├── CSS/
│   ├── admin.css
│   ├── carrito.css
│   ├── catalogo.css
│   ├── detalle.css
│   ├── header.css
│   ├── home.css
│   ├── responsive.css
│   └── styles.css
│
├── js/
│   ├── admin.js
│   ├── almacenamiento.js
│   ├── auth.js
│   ├── carrito.js
│   ├── catalogo.js
│   ├── contactos-admin.js
│   ├── detalle.js
│   ├── main.js
│   ├── pedido.js
│   ├── productos.js
│   └── whatsapp.js
│
├── pages/
│   ├── admin.html
│   ├── catalogo.html
│   ├── detalle.html
│   ├── login.html
│   └── pedido.html
│
├── index.html
├── README.md
└── README.txt
```

---

## 🚀 Instalación y ejecución

1. Descargar o clonar este repositorio.
2. Abrir la carpeta `DULCE-CUCHARA`.
3. Abrir el archivo `index.html` mediante un servidor web local.
4. Se recomienda utilizar Visual Studio Code con la extensión Live Server.
5. Navegar por las diferentes secciones de la aplicación.

Se requiere un navegador web actualizado y conexión a Internet para utilizar las funcionalidades de WhatsApp.

---

## 💾 Almacenamiento de información

La aplicación utiliza LocalStorage para conservar información directamente en el navegador.

Los datos almacenados incluyen:

- Productos administrados.
- Contactos y vendedores.
- Información del carrito de compras.

**Importante:** la información se conserva en el navegador donde fue registrada. No existe una base de datos centralizada ni sincronización automática entre dispositivos.

---

## 📱 Diseño responsive

La interfaz incorpora hojas de estilo adaptables para facilitar su visualización y navegación desde computadores, tabletas y teléfonos móviles.

---

## ⚠️ Consideraciones y limitaciones

- No cuenta con una base de datos centralizada.
- La información administrativa se almacena localmente.
- Los datos no se sincronizan automáticamente entre diferentes dispositivos.
- La autenticación administrativa corresponde a una implementación académica de demostración y no debe considerarse un sistema de seguridad de producción.
- Los pedidos se preparan mediante enlaces de WhatsApp y requieren confirmación manual de envío.

---

## 🎓 Información académica

**Nombre:** Dulce Cuchara  
**Asignatura:** Desarrollo de Software en Equipo - TSPi  
**Tipo:** Aplicación web académica.

---

## 📌 Estado de la aplicación

Aplicación web académica funcional que integra catálogo digital, consulta de productos, carrito de compras, preparación de pedidos mediante WhatsApp y panel administrativo para la gestión de productos y vendedores.

