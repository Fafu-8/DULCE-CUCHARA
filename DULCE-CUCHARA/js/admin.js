
document.addEventListener("DOMContentLoaded", function () {

    // 1. Protección del panel
    if (sessionStorage.getItem("adminAutenticado") !== "true") {
        window.location.replace("login.html");
        return;
    }

    // 2. Elementos del formulario
    const formulario = document.getElementById("producto-form");
    const listaProductos = document.getElementById("lista-admin-productos");

    const campoId = document.getElementById("id-producto");
    const campoNombre = document.getElementById("nombre-producto");
    const campoCategoria = document.getElementById("categoria-producto");
    const campoPrecio = document.getElementById("precio-producto");
    const campoDescripcion = document.getElementById("descripcion-producto");
    const campoIngredientes = document.getElementById("ingredientes-producto");
    const campoAlergenos = document.getElementById("alergenos-producto");
    const campoTamano = document.getElementById("tamano-producto");
    const campoImagen = document.getElementById("imagen-producto");
    const campoDisponible = document.getElementById("disponible-producto");

    const tituloFormulario = document.getElementById("titulo-formulario");
    const botonCancelar = document.getElementById("btn-cancelar-edicion");
    const botonCerrar = document.getElementById("btn-cerrar-sesion");

    const totalProductos = document.getElementById("total-productos");
    const productosDisponibles = document.getElementById("productos-disponibles");

    // 3. Funciones auxiliares
    function formatoPrecio(precio) {
        return precio.toLocaleString("es-CO", {
            style: "currency",
            currency: "COP",
            maximumFractionDigits: 0
        });
    }

    function escaparHTML(valor) {
        return String(valor ?? "").replace(/[&<>"']/g, function (caracter) {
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

    function guardarCambios() {
        guardarProductos();
        mostrarProductos();
    }

    function limpiarFormulario() {
        formulario.reset();
        campoId.value = "";
        campoDisponible.checked = true;

        tituloFormulario.textContent = "Registrar nuevo postre";
        formulario.querySelector('button[type="submit"]').textContent =
            "Guardar producto";

        botonCancelar.hidden = true;
    }

    // 4. Mostrar productos
    function mostrarProductos() {

        listaProductos.innerHTML = "";

        totalProductos.textContent = productos.length;

        const disponibles = productos.filter(
            producto => producto.disponible
        ).length;

        productosDisponibles.textContent = disponibles;

        if (productos.length === 0) {
            listaProductos.textContent = "No hay productos registrados.";
            return;
        }

        productos.forEach(function (producto) {

            const tarjeta = document.createElement("article");
            tarjeta.className = "admin-producto";

            tarjeta.innerHTML = `
                <div class="admin-producto-info">
                    <img
                        src="${escaparHTML(producto.imagen)}"
                        alt="${escaparHTML(producto.nombre)}"
                    >

                    <div>
                        <h3>${escaparHTML(producto.nombre)}</h3>
                        <p>Categoría: ${escaparHTML(producto.categoria)}</p>
                        <p>Precio: ${formatoPrecio(producto.precio)}</p>
                        <p>
                            Estado:
                            <strong>
                                ${producto.disponible ? "Disponible" : "Agotado"}
                            </strong>
                        </p>
                    </div>
                </div>

                <div class="admin-producto-acciones">
                    <button type="button" data-accion="editar" data-id="${producto.id}">
                        Editar
                    </button>

                    <button type="button" data-accion="disponibilidad" data-id="${producto.id}">
                        ${producto.disponible ? "Marcar agotado" : "Activar"}
                    </button>

                    <button type="button" data-accion="eliminar" data-id="${producto.id}">
                        Eliminar
                    </button>
                </div>
            `;

            listaProductos.appendChild(tarjeta);
        });
    }

    // 5. Agregar o actualizar productos
    formulario.addEventListener("submit", function (event) {

        event.preventDefault();

        const nombre = campoNombre.value.trim();
        const categoria = campoCategoria.value;
        const precio = Number(campoPrecio.value);
        const descripcion = campoDescripcion.value.trim();
        const ingredientes = campoIngredientes.value
            .split(",")
            .map(item => item.trim())
            .filter(Boolean);

        const alergenos = campoAlergenos.value.trim()
            ? campoAlergenos.value.split(",")
                .map(item => item.trim())
                .filter(Boolean)
            : ["No especificados"];

        const tamano = campoTamano.value.trim();
        const imagen = campoImagen.value.trim();
        const disponible = campoDisponible.checked;

        if (
            !nombre ||
            !categoria ||
            !descripcion ||
            !tamano ||
            !imagen ||
            !Number.isFinite(precio) ||
            precio <= 0 ||
            ingredientes.length === 0
        ) {
            alert("Por favor, completa correctamente todos los campos obligatorios.");
            return;
        }

        let urlImagen;

        try {
            urlImagen = new URL(imagen);

            if (!["http:", "https:"].includes(urlImagen.protocol)) {
                throw new Error("URL no válida");
            }
        } catch (error) {
            alert("La imagen debe tener una dirección web válida.");
            return;
        }

        const idExistente = Number(campoId.value);

        if (campoId.value !== "") {

            const indice = productos.findIndex(
                producto => producto.id === idExistente
            );

            if (indice === -1) {
                alert("No se encontró el producto que deseas editar.");
                return;
            }

            productos[indice] = {
                ...productos[indice],
                nombre,
                categoria,
                precio,
                descripcion,
                ingredientes,
                alergenos,
                tamano,
                imagen,
                disponible
            };

            alert("Producto actualizado correctamente.");

        } else {

            const nuevoId = productos.length > 0
                ? Math.max(...productos.map(producto => producto.id)) + 1
                : 1;

            const nuevoProducto = {
                id: nuevoId,
                nombre,
                categoria,
                precio,
                descripcion,
                ingredientes,
                alergenos,
                tamano,
                imagen,
                disponible,
                destacado: false
            };

            productos.push(nuevoProducto);

            alert("Producto agregado correctamente.");
        }

        guardarCambios();
        limpiarFormulario();
    });

    // 6. Editar, cambiar disponibilidad o eliminar
    listaProductos.addEventListener("click", function (event) {

        const boton = event.target.closest("button[data-accion]");

        if (!boton) return;

        const id = Number(boton.dataset.id);
        const accion = boton.dataset.accion;

        const producto = productos.find(
            item => item.id === id
        );

        if (!producto) return;

        if (accion === "editar") {

            campoId.value = producto.id;
            campoNombre.value = producto.nombre;
            campoCategoria.value = producto.categoria;
            campoPrecio.value = producto.precio;
            campoDescripcion.value = producto.descripcion;
            campoIngredientes.value = producto.ingredientes.join(", ");
            campoAlergenos.value = producto.alergenos.join(", ");
            campoTamano.value = producto.tamano;
            campoImagen.value = producto.imagen;
            campoDisponible.checked = producto.disponible;

            tituloFormulario.textContent = "Editar producto";
            formulario.querySelector('button[type="submit"]').textContent =
                "Actualizar producto";

            botonCancelar.hidden = false;

            formulario.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

        if (accion === "disponibilidad") {

            producto.disponible = !producto.disponible;

            guardarCambios();
        }

        if (accion === "eliminar") {

            const confirmar = confirm(
                `¿Estás seguro de eliminar "${producto.nombre}"?`
            );

            if (!confirmar) return;

            const indice = productos.findIndex(
                item => item.id === id
            );

            productos.splice(indice, 1);

            guardarCambios();
            limpiarFormulario();

            alert("Producto eliminado correctamente.");
        }

    });

    // 7. Cancelar edición
    botonCancelar.addEventListener("click", limpiarFormulario);

    // 8. Cerrar sesión
    botonCerrar.addEventListener("click", function () {

        sessionStorage.removeItem("adminAutenticado");

        window.location.replace("login.html");

    });

    // 9. Carga inicial
    mostrarProductos();

});
