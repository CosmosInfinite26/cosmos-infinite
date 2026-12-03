let codigoSecreto = "";

document.addEventListener("keydown", function(event) {
    codigoSecreto += event.key.toLowerCase();

    if (codigoSecreto.length > 6) {
        codigoSecreto = codigoSecreto.slice(-6);
    }

    if (codigoSecreto === "cosmos") {
        mostrarSecreto();
        codigoSecreto = "";
    }
});

function mostrarSecreto() {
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
            <button id="cerrar-secreto">REGRESAR AL UNIVERSO</button>
        </div>
    `;

    document.body.appendChild(secreto);

    document.getElementById("cerrar-secreto").onclick = function() {
        secreto.remove();
    };
}