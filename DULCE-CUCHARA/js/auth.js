
document.addEventListener("DOMContentLoaded", function () {

    const formularioLogin = document.getElementById("form-login");
    const mensajeLogin = document.getElementById("mensaje-login");

    const ADMIN_CORREO = "admin@dulcecuchara.com";
    const ADMIN_CONTRASENA = "Dulce123";

    formularioLogin.addEventListener("submit", function (event) {

        event.preventDefault();

        const correo = document.getElementById("correo").value.trim();
        const contrasena = document.getElementById("contrasena").value;

        if (
            correo === ADMIN_CORREO &&
            contrasena === ADMIN_CONTRASENA
        ) {

            sessionStorage.setItem("adminAutenticado", "true");

            window.location.href = "admin.html";

        } else {

            mensajeLogin.textContent =
                "Correo o contraseña incorrectos.";

        }

    });

});
