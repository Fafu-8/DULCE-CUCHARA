
/* ==========================================
   DULCE CUCHARA
   FUNCIONALIDAD DE LA PÁGINA DEL PEDIDO
========================================== */

const listaCarrito = document.getElementById("lista-carrito");
const cantidadProductos = document.getElementById("cantidad-productos");
const resumenCantidad = document.getElementById("resumen-cantidad");
const subtotalPedido = document.getElementById("subtotal-pedido");
const totalPedido = document.getElementById("total-pedido");
const botonWhatsApp = document.getElementById("btn-whatsapp");
const contenedorWhatsApp = document.getElementById("pedidos-whatsapp");

// Formatear precios
function formatoPrecio(precio) {
    return Number(precio).toLocaleString("es-CO", {
        style: "currency",
        currency: "COP",
        maximumFractionDigits: 0
    });
}

// Evitar insertar texto no confiable como HTML
function escaparHTML(valor) {
    return String(valor ?? "").replace(/[&<>"']/g, caracter => {
        const entidades = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entidades[caracter];
    });
}

// Mostrar productos del carrito
function mostrarCarrito() {

    const carrito = obtenerCarrito();

    const productosCarrito = carrito.map(item => {

        const producto = productos.find(
            p => Number(p.id) === Number(item.id)
        );

        if (!producto) return null;

        return {
            ...producto,
            cantidad: Number(item.cantidad)
        };

    }).filter(Boolean);

    const totalUnidades = productosCarrito.reduce(
        (total, producto) => total + producto.cantidad,
        0
    );

    cantidadProductos.textContent =
        `${totalUnidades} ${totalUnidades === 1 ? "producto" : "productos"}`;

    resumenCantidad.textContent = totalUnidades;

    if (productosCarrito.length === 0) {

        listaCarrito.innerHTML = `
            <div class="carrito-vacio">
                <div class="carrito-icono">🍰</div>
                <h3>Tu carrito está vacío</h3>
                <p>¡Tenemos postres deliciosos esperándote!</p>
                <a href="catalogo.html" class="btn-ir-catalogo">
                    Explorar catálogo
                </a>
            </div>
        `;

        subtotalPedido.textContent = formatoPrecio(0);
        totalPedido.textContent = formatoPrecio(0);
        botonWhatsApp.disabled = true;
        botonWhatsApp.style.opacity = "0.5";
        contenedorWhatsApp.innerHTML = "";

        return;
    }

    botonWhatsApp.disabled = false;
    botonWhatsApp.style.opacity = "1";

    listaCarrito.innerHTML = productosCarrito.map(producto => `

        <article class="producto-carrito">

            <img
                src="${escaparHTML(producto.imagen)}"
                alt="${escaparHTML(producto.nombre)}"
            >

            <div class="producto-carrito-info">

                <h3>${escaparHTML(producto.nombre)}</h3>

                <p>${escaparHTML(producto.tamano)}</p>

                <span class="producto-carrito-precio">
                    ${formatoPrecio(producto.precio)}
                </span>

                <div class="controles-cantidad">

                    <button
                        type="button"
                        data-accion="disminuir"
                        data-id="${producto.id}"
                        aria-label="Disminuir cantidad"
                    >−</button>

                    <span>${producto.cantidad}</span>

                    <button
                        type="button"
                        data-accion="aumentar"
                        data-id="${producto.id}"
                        aria-label="Aumentar cantidad"
                    >+</button>

                </div>

                <button
                    type="button"
                    class="btn-eliminar"
                    data-accion="eliminar"
                    data-id="${producto.id}"
                >
                    Eliminar
                </button>

            </div>

            <div class="producto-carrito-total">
                ${formatoPrecio(producto.precio * producto.cantidad)}
            </div>

        </article>

    `).join("");

    const total = calcularTotal();

    subtotalPedido.textContent = formatoPrecio(total);
    totalPedido.textContent = formatoPrecio(total);
}

// Controles de cantidades y eliminación
listaCarrito.addEventListener("click", function(event) {

    const boton = event.target.closest("button[data-accion]");

    if (!boton) return;

    const idProducto = Number(boton.dataset.id);
    const accion = boton.dataset.accion;
    const carrito = obtenerCarrito();

    const producto = carrito.find(
        item => Number(item.id) === idProducto
    );

    if (!producto) return;

    if (accion === "aumentar") {
        actualizarCantidad(idProducto, producto.cantidad + 1);
    }

    if (accion === "disminuir") {
        actualizarCantidad(idProducto, producto.cantidad - 1);
    }

    if (accion === "eliminar") {
        eliminarDelCarrito(idProducto);
    }

    contenedorWhatsApp.innerHTML = "";
    mostrarCarrito();
});

// Preparar los pedidos separados por vendedor
botonWhatsApp.addEventListener("click", function() {

    const carrito = obtenerCarrito();

    if (carrito.length === 0) {
        alert("Tu carrito está vacío.");
        return;
    }

    const resultado = generarPedidosWhatsApp(carrito);

    if (resultado.categoriasSinVendedor.length > 0) {

        alert(
            "No hay vendedores activos asignados a estas categorías:\n\n" +
            resultado.categoriasSinVendedor.join(", ") +
            "\n\nPor favor, contacta con la administración de Dulce Cuchara."
        );

        contenedorWhatsApp.innerHTML = "";
        return;
    }

    if (resultado.categoriasDuplicadas.length > 0) {

        alert(
            "Hay más de un vendedor activo asignado a estas categorías:\n\n" +
            resultado.categoriasDuplicadas.join(", ") +
            "\n\nLa administración debe corregir esas asignaciones."
        );

        contenedorWhatsApp.innerHTML = "";
        return;
    }

    if (resultado.grupos.length === 0) {
        alert("No se pudieron preparar los pedidos.");
        return;
    }

    contenedorWhatsApp.innerHTML = `
        <h3>Pedidos preparados</h3>
        <p>Selecciona cada vendedor para abrir su pedido por WhatsApp.</p>

        ${resultado.grupos.map(grupo => {

            const vendedor = escaparHTML(grupo.vendedor.nombre);
            const enlace = crearMensajeWhatsApp(grupo);
            const unidades = grupo.productos.reduce(
                (total, producto) => total + producto.cantidad,
                0
            );
            const total = grupo.productos.reduce(
                (suma, producto) => suma + producto.precio * producto.cantidad,
                0
            );

            return `
                <article class="pedido-vendedor">

                    <h4>${vendedor}</h4>

                    <p>
                        ${unidades} ${unidades === 1 ? "producto" : "productos"}
                    </p>

                    <p>
                        Total: <strong>${formatoPrecio(total)}</strong>
                    </p>

                    <a
                        href="${enlace}"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="btn-whatsapp"
                    >
                        Enviar pedido a ${vendedor}
                    </a>

                </article>
            `;

        }).join("")}
    `;

    contenedorWhatsApp.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
});

// Mostrar el carrito al entrar
mostrarCarrito();

