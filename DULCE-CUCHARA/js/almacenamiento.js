
const CLAVE_PRODUCTOS = "dulceCucharaProductos";

// Recuperar productos guardados en el navegador
function cargarProductosGuardados() {
    const datosGuardados = localStorage.getItem(CLAVE_PRODUCTOS);

    if (!datosGuardados) {
        return;
    }

    try {
        const productosGuardados = JSON.parse(datosGuardados);

        if (Array.isArray(productosGuardados)) {

            // Actualizar las imágenes con las direcciones de productos.js
            const productosActualizados = productosGuardados.map(productoGuardado => {
                const productoActual = productos.find(
                    producto => producto.id === productoGuardado.id
                );

                if (productoActual) {
                    return {
                        ...productoGuardado,
                        imagen: productoActual.imagen
                    };
                }

                return productoGuardado;
            });

            // Actualizar el arreglo original
            productos.splice(
                0,
                productos.length,
                ...productosActualizados
            );

            // Guardar los cambios en LocalStorage
            guardarProductos();
        }

    } catch (error) {
        console.error("No se pudieron cargar los productos:", error);
    }
}

// Guardar los productos actuales
function guardarProductos() {
    localStorage.setItem(
        CLAVE_PRODUCTOS,
        JSON.stringify(productos)
    );
}

// Cargar los productos al iniciar la página
cargarProductosGuardados();

