
/* ==========================================
   DULCE CUCHARA
   PREPARACIÓN DE PEDIDOS POR WHATSAPP
========================================== */

const CLAVE_CONTACTOS_WHATSAPP = "dulceCucharaContactos";

function formatoPrecioWhatsApp(precio) {
    return Number(precio).toLocaleString("es-CO", {
        style: "currency",
        currency: "COP",
        maximumFractionDigits: 0
    });
}

// Agrupar los productos según el vendedor de cada categoría
function generarPedidosWhatsApp(carrito) {

    let contactos = [];

    try {
        contactos = JSON.parse(
            localStorage.getItem(CLAVE_CONTACTOS_WHATSAPP)
        ) || [];
    } catch (error) {
        console.error("Error al leer los contactos:", error);
        return {
            grupos: [],
            categoriasSinVendedor: [],
            categoriasDuplicadas: []
        };
    }

    const grupos = new Map();
    const categoriasSinVendedor = new Set();
    const categoriasDuplicadas = new Set();

    carrito.forEach(function (item) {

        const producto = productos.find(
            p => Number(p.id) === Number(item.id)
        );

        if (!producto) return;

        const vendedores = contactos.filter(contacto =>
            contacto.activo === true &&
            Array.isArray(contacto.categorias) &&
            contacto.categorias.includes(producto.categoria)
        );

        if (vendedores.length === 0) {
            categoriasSinVendedor.add(producto.categoria);
            return;
        }

        if (vendedores.length > 1) {
            categoriasDuplicadas.add(producto.categoria);
            return;
        }

        const vendedor = vendedores[0];

        if (!grupos.has(String(vendedor.id))) {
            grupos.set(String(vendedor.id), {
                vendedor,
                productos: []
            });
        }

        grupos.get(String(vendedor.id)).productos.push({
            ...producto,
            cantidad: Number(item.cantidad)
        });
    });

    // No preparar pedidos si existe alguna asignación incorrecta
    if (
        categoriasSinVendedor.size > 0 ||
        categoriasDuplicadas.size > 0
    ) {
        return {
            grupos: [],
            categoriasSinVendedor: [...categoriasSinVendedor],
            categoriasDuplicadas: [...categoriasDuplicadas]
        };
    }

    return {
        grupos: Array.from(grupos.values()),
        categoriasSinVendedor: [],
        categoriasDuplicadas: []
    };
}

// Crear el mensaje individual para cada vendedor
function crearMensajeWhatsApp(grupo) {

    let mensaje =
        "¡Hola! Quiero realizar este pedido en Dulce Cuchara:\n\n";

    let total = 0;
    let unidades = 0;

    grupo.productos.forEach(function (producto) {

        const subtotal = producto.precio * producto.cantidad;

        total += subtotal;
        unidades += producto.cantidad;

        mensaje += `• ${producto.nombre}\n`;
        mensaje += `  Cantidad: ${producto.cantidad}\n`;
        mensaje += `  Precio: ${formatoPrecioWhatsApp(subtotal)}\n\n`;
    });

    mensaje += `Total de productos: ${unidades}\n`;
    mensaje += `TOTAL: ${formatoPrecioWhatsApp(total)}\n\n`;
    mensaje += "Quedo pendiente de confirmar el domicilio. ¡Gracias!";

    const numero = String(grupo.vendedor.numero).replace(/\D/g, "");

    return `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`;
}
