
document.addEventListener("DOMContentLoaded", function () {

    // Protección adicional del módulo
    if (sessionStorage.getItem("adminAutenticado") !== "true") {
        return;
    }
    console.log("CONTACTOS: sesión administrativa verificada");

    const CLAVE_CONTACTOS = "dulceCucharaContactos";

    const CATEGORIAS = [
        "clasicos",
        "tradicionales",
        "frutales",
        "especiales"
    ];

    const formulario = document.getElementById("contacto-form");
    const campoId = document.getElementById("id-contacto");
    const campoNombre = document.getElementById("nombre-contacto");
    const campoNumero = document.getElementById("numero-contacto");
    const campoActivo = document.getElementById("activo-contacto");
    const listaContactos = document.getElementById("lista-contactos");
    const botonCancelar = document.getElementById("btn-cancelar-contacto");
    const botonGuardar = document.getElementById("btn-guardar-contacto");

    // Comprobar que los elementos existen
    console.log("Formulario:", formulario);
    console.log("Lista:", listaContactos);
    console.log("Botón guardar:", botonGuardar);

    let contactos = [];

    // Cargar contactos guardados
    function cargarContactos() {
        try {
            const datos = localStorage.getItem(CLAVE_CONTACTOS);
            const guardados = datos ? JSON.parse(datos) : [];

            contactos = Array.isArray(guardados) ? guardados : [];

        } catch (error) {
            console.error("Error al cargar contactos:", error);
            contactos = [];
            alert("No se pudieron cargar los contactos guardados.");
        }
    }

    // Guardar contactos
    function guardarContactos() {
        try {
            localStorage.setItem(
                CLAVE_CONTACTOS,
                JSON.stringify(contactos)
            );
            return true;

        } catch (error) {
            console.error("Error al guardar contactos:", error);
            alert("No se pudieron guardar los contactos.");
            return false;
        }
    }

    // Evitar insertar HTML no confiable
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

    function obtenerCategoriasSeleccionadas() {
        return Array.from(
            formulario.querySelectorAll(
                'input[name="categorias-contacto"]:checked'
            )
        ).map(campo => campo.value);
    }

    function mostrarCategoriasSeleccionadas(categorias) {
        formulario.querySelectorAll(
            'input[name="categorias-contacto"]'
        ).forEach(function (campo) {
            campo.checked = categorias.includes(campo.value);
        });
    }

    function nombreCategoria(categoria) {
        const nombres = {
            clasicos: "Clásicos",
            tradicionales: "Tradicionales",
            frutales: "Frutales",
            especiales: "Especiales"
        };

        return nombres[categoria] || categoria;
    }

    // Mostrar contactos registrados
    function mostrarContactos() {

        listaContactos.innerHTML = "";

        if (contactos.length === 0) {
            listaContactos.textContent =
                "Todavía no tienes contactos registrados.";
            return;
        }

        contactos.forEach(function (contacto) {

            const categorias = contacto.categorias
                .map(nombreCategoria)
                .join(", ");

            const tarjeta = document.createElement("article");
            tarjeta.className = "admin-contacto";

            tarjeta.innerHTML = `
                <div>
                    <h4>${escaparHTML(contacto.nombre)}</h4>

                    <p>
                        WhatsApp:
                        ${escaparHTML(contacto.numero)}
                    </p>

                    <p>
                        Categorías:
                        ${escaparHTML(categorias)}
                    </p>

                    <p>
                        Estado:
                        <strong>
                            ${contacto.activo ? "Activo" : "Inactivo"}
                        </strong>
                    </p>
                </div>

                <div class="admin-contacto-acciones">

                    <button type="button"
                        data-accion="editar"
                        data-id="${contacto.id}">
                        Editar
                    </button>

                    <button type="button"
                        data-accion="eliminar"
                        data-id="${contacto.id}">
                        Eliminar
                    </button>

                </div>
            `;

            listaContactos.appendChild(tarjeta);
        });
    }

    // Limpiar formulario
    function limpiarFormulario() {

        formulario.reset();

        campoId.value = "";
        campoActivo.checked = true;

        mostrarCategoriasSeleccionadas([]);

        botonGuardar.textContent = "Guardar contacto";
        botonCancelar.hidden = true;
    }

    // Registrar o actualizar contacto
    formulario.addEventListener("submit", function (event) {

        event.preventDefault();

        const nombre = campoNombre.value.trim();

        // Guardamos únicamente dígitos
        const numero = campoNumero.value.replace(/\D/g, "");

        const categorias = obtenerCategoriasSeleccionadas();
        const activo = campoActivo.checked;

        if (!nombre) {
            alert("Escribe el nombre del vendedor.");
            return;
        }

        if (!/^\d{10,15}$/.test(numero)) {
            alert(
                "Escribe un número válido de 10 a 15 dígitos, incluyendo el indicativo del país."
            );
            return;
        }

        if (categorias.length === 0) {
            alert("Selecciona al menos una categoría.");
            return;
        }

        const id = campoId.value;

        // Evitar duplicar números
        const numeroDuplicado = contactos.some(function (contacto) {
            return contacto.numero === numero &&
                String(contacto.id) !== id;
        });

        if (numeroDuplicado) {
            alert("Este número de WhatsApp ya está registrado.");
            return;
        }
        
        // Evitar que dos vendedores activos compartan una categoría
        if (activo) {

            const categoriaOcupada = contactos.some(contacto => {

                if (
                    contacto.activo !== true ||
                    String(contacto.id) === id
                ) {
                    return false;
                }

                return categorias.some(categoria =>
                    Array.isArray(contacto.categorias) &&
                    contacto.categorias.includes(categoria)
                );
            });

            if (categoriaOcupada) {
                alert(
                    "Una o más categorías ya están asignadas a otro vendedor activo. " +
                    "Cada categoría debe tener un único vendedor activo."
                );
                return;
            }
        }

        if (id !== "") {

            const indice = contactos.findIndex(
                contacto => String(contacto.id) === id
            );

            if (indice === -1) {
                alert("No se encontró el contacto que deseas editar.");
                return;
            }

            contactos[indice] = {
                ...contactos[indice],
                nombre,
                numero,
                categorias,
                activo
            };

            if (!guardarContactos()) return;

            alert("Contacto actualizado correctamente.");

        } else {

            const nuevoContacto = {
                id: Date.now(),
                nombre,
                numero,
                categorias,
                activo
            };

            contactos.push(nuevoContacto);

            if (!guardarContactos()) {
                contactos.pop();
                return;
            }

            alert("Contacto registrado correctamente.");
        }

        mostrarContactos();
        limpiarFormulario();
    });

    // Editar o eliminar contactos
    listaContactos.addEventListener("click", function (event) {

        const boton = event.target.closest("button[data-accion]");

        if (!boton) return;

        const id = Number(boton.dataset.id);
        const accion = boton.dataset.accion;

        const contacto = contactos.find(
            item => item.id === id
        );

        if (!contacto) return;

        if (accion === "editar") {

            campoId.value = contacto.id;
            campoNombre.value = contacto.nombre;
            campoNumero.value = contacto.numero;
            campoActivo.checked = contacto.activo;

            mostrarCategoriasSeleccionadas(contacto.categorias);

            botonGuardar.textContent = "Actualizar contacto";
            botonCancelar.hidden = false;

            formulario.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }

        if (accion === "eliminar") {

            const confirmar = confirm(
                `¿Deseas eliminar el contacto "${contacto.nombre}"?`
            );

            if (!confirmar) return;

            const indice = contactos.findIndex(
                item => item.id === id
            );

            const eliminado = contactos.splice(indice, 1)[0];

            if (!guardarContactos()) {
                contactos.splice(indice, 0, eliminado);
                return;
            }

            mostrarContactos();
            limpiarFormulario();

            alert("Contacto eliminado correctamente.");
        }
    });

    // Cancelar edición
    botonCancelar.addEventListener("click", limpiarFormulario);

    // Inicio
    cargarContactos();
    mostrarContactos();

});
