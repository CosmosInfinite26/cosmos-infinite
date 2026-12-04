document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // TERMINAL COSMOS
    // =====================================

    const entrada = document.getElementById("codigo-secreto");
    const boton = document.getElementById("comprobar-codigo");
    const respuesta = document.getElementById("respuesta-secreta");

    // Comprobar el código secreto
    function comprobarCodigo() {

        if (!entrada || !respuesta) return;

        const codigo = entrada.value.trim().toLowerCase();

        if (codigo === "cosmos") {

            respuesta.textContent = "¡ACCESO CONCEDIDO! Bienvenido al universo secreto.";
            respuesta.style.color = "#00ffb3";

            mostrarSecreto();

            entrada.value = "";

        } else {

            respuesta.textContent = "CÓDIGO INCORRECTO. Inténtalo nuevamente.";
            respuesta.style.color = "#ff5555";

            entrada.value = "";
        }
    }

    // Botón de desbloqueo
    if (boton) {
        boton.addEventListener("click", comprobarCodigo);
    }

    // Desbloquear también con Enter
    if (entrada) {
        entrada.addEventListener("keydown", function (event) {

            if (event.key === "Enter") {
                comprobarCodigo();
            }

        });
    }


    // =====================================
    // VENTANA SECRETA COSMOS
    // =====================================

    function mostrarSecreto() {

        // Evitar ventanas duplicadas
        if (document.getElementById("secreto-cosmos")) return;

        const secreto = document.createElement("div");

        secreto.id = "secreto-cosmos";

        secreto.innerHTML = `
            <div class="secreto-contenido">

                <h1>🌌 ACCESO SECRETO</h1>

                <h2>LOS CREADORES DE COSMOS INFINITE</h2>

                <p>Dos mentes, un universo infinito.</p>

                <p>Todo gran descubrimiento comienza con una idea.</p>

                <p class="firma">COSMOS INFINITE © 2026</p>

                <button id="cerrar-secreto">
                    REGRESAR AL UNIVERSO
                </button>

            </div>
        `;

        document.body.appendChild(secreto);

        // Cerrar ventana
        const cerrar = document.getElementById("cerrar-secreto");

        cerrar.addEventListener("click", function () {
            secreto.remove();
        });

        // Cerrar con Escape
        function cerrarConEscape(event) {

            if (event.key === "Escape") {

                secreto.remove();

                document.removeEventListener(
                    "keydown",
                    cerrarConEscape
                );
            }
        }

        document.addEventListener("keydown", cerrarConEscape);

    }

});