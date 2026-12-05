
document.addEventListener("DOMContentLoaded", () => {

    // ==========================================
    // TERMINAL SECRETA
    // ==========================================

    const entrada = document.getElementById("codigo-secreto");
    const boton = document.getElementById("comprobar-codigo");
    const respuesta = document.getElementById("respuesta-secreta");

    if (entrada && boton && respuesta) {
        boton.addEventListener("click", comprobarCodigo);

        entrada.addEventListener("keydown", (event) => {
            if (event.key === "Enter") comprobarCodigo();
        });
    }

    function comprobarCodigo() {
        const codigo = entrada.value.trim().toLowerCase();

        if (codigo === "cosmos") {
            mostrarSecreto();
        } else if (codigo === "bigbang") {
            mostrarBigBang();
        } else if (codigo === "pulsar") {
            mostrarPulsar();
        } else if (codigo === "andromeda") {
            mostrarAndromeda();
        } else {
            respuesta.textContent = "Código desconocido. Acceso denegado.";
            return;
        }

        respuesta.textContent = "Código aceptado. Abriendo transmisión...";
        entrada.value = "";
    }


    // ==========================================
    // SISTEMA GENERAL DE VENTANAS
    // ==========================================

    function cerrarVentana(secreto, funcionExtra) {
        const botonCerrar = secreto.querySelector("#cerrar-secreto");

        function cerrar() {
            document.removeEventListener("keydown", cerrarConEscape);

            if (funcionExtra) funcionExtra();

            secreto.remove();
        }

        function cerrarConEscape(event) {
            if (event.key === "Escape") cerrar();
        }

        botonCerrar.addEventListener("click", cerrar);
        document.addEventListener("keydown", cerrarConEscape);
    }


    // ==========================================
    // CÓDIGO: COSMOS
    // ==========================================

    function mostrarSecreto() {
        const secreto = document.createElement("div");
        secreto.id = "secreto-cosmos";

        secreto.innerHTML = `
            <div class="secreto-contenido">

                <h1>🌌 ACCESO SECRETO</h1>

                <h2>LOS CREADORES DE COSMOS INFINITE</h2>

                <p>Dos mentes, un universo infinito.</p>

                <p>Todo gran descubrimiento comienza con una idea.</p>

                <p>COSMOS INFINITE © 2026</p>

                <button id="cerrar-secreto">
                    CERRAR
                </button>

            </div>
        `;

        document.body.appendChild(secreto);
        cerrarVentana(secreto);
    }


    // ==========================================
    // CÓDIGO: BIG BANG
    // ==========================================

    function mostrarBigBang() {
        const secreto = document.createElement("div");
        secreto.id = "secreto-cosmos";

        secreto.innerHTML = `
            <div class="secreto-contenido">

                <h1>⚠️ ARCHIVO CLASIFICADO</h1>

                <h2>EL ORIGEN DEL UNIVERSO</h2>

                <p>
                    Hace aproximadamente 13.800 millones de años,
                    el universo comenzó a expandirse desde un estado
                    extremadamente caliente y denso.
                </p>

                <p>
                    Este acontecimiento es conocido como el Big Bang.
                </p>

                <p>ARCHIVO: BB-001</p>

                <p>ESTADO: INFORMACIÓN DESCLASIFICADA</p>

                <button id="cerrar-secreto">
                    CERRAR ARCHIVO
                </button>

            </div>
        `;

        document.body.appendChild(secreto);
        cerrarVentana(secreto);
    }


    // ==========================================
    // FUNCIONES PARA MOVER VENTANAS
    // ==========================================

    function hacerMovible(panel, barra) {
        let moviendo = false;
        let punteroActivo = null;

        let inicioX = 0;
        let inicioY = 0;
        let posicionX = 0;
        let posicionY = 0;

        panel.style.position = "relative";
        panel.style.maxHeight = "80vh";
        panel.style.overflowY = "auto";
        panel.style.boxSizing = "border-box";

        barra.style.cursor = "grab";
        barra.style.touchAction = "none";
        barra.style.userSelect = "none";

        function empezar(event) {
            if (event.button !== 0) return;

            moviendo = true;
            punteroActivo = event.pointerId;

            inicioX = event.clientX - posicionX;
            inicioY = event.clientY - posicionY;

            barra.style.cursor = "grabbing";

            barra.setPointerCapture(event.pointerId);
            event.preventDefault();
        }

        function mover(event) {
            if (!moviendo || event.pointerId !== punteroActivo) return;

            posicionX = event.clientX - inicioX;
            posicionY = event.clientY - inicioY;

            const limiteX = window.innerWidth / 2;
            const limiteY = window.innerHeight / 2;

            posicionX = Math.max(-limiteX, Math.min(limiteX, posicionX));
            posicionY = Math.max(-limiteY, Math.min(limiteY, posicionY));

            panel.style.left = `${posicionX}px`;
            panel.style.top = `${posicionY}px`;
        }

        function terminar(event) {
            if (event.pointerId !== punteroActivo) return;

            moviendo = false;
            punteroActivo = null;
            barra.style.cursor = "grab";
        }

        function perderPuntero() {
            moviendo = false;
            punteroActivo = null;
            barra.style.cursor = "grab";
        }

        barra.addEventListener("pointerdown", empezar);
        barra.addEventListener("pointermove", mover);
        barra.addEventListener("pointerup", terminar);
        barra.addEventListener("pointercancel", terminar);
        barra.addEventListener("lostpointercapture", perderPuntero);

        return perderPuntero;
    }


    // ==========================================
    // CÓDIGO: PULSAR
    // ==========================================

    function mostrarPulsar() {
        const secreto = document.createElement("div");
        secreto.id = "secreto-cosmos";

        secreto.innerHTML = `
            <div class="secreto-contenido" id="panel-pulsar">

                <div id="barra-mover-pulsar"
                     style="
                        cursor:grab;
                        touch-action:none;
                        user-select:none;
                        padding:12px;
                        background:rgba(90,70,180,.25);
                        border-radius:10px;
                        margin-bottom:18px;
                        text-align:center;
                     ">
                    ⠿ ARRASTRA AQUÍ PARA MOVER LA VENTANA
                </div>

                <h1>📡 TRANSMISIÓN DETECTADA</h1>

                <h2>SEÑAL PROCEDENTE DE PSR B1919+21</h2>

                <p>
                    Un púlsar ha emitido una secuencia desconocida.
                    Introduce las teclas en el orden indicado.
                </p>

                <div id="secuencia-pulsar"
                     style="
                        display:flex;
                        justify-content:center;
                        gap:8px;
                        flex-wrap:wrap;
                        margin:20px 0;
                     ">
                </div>

                <h2 id="tecla-actual"
                    style="font-size:42px;color:#a99aff;">
                    Z
                </h2>

                <p id="progreso-pulsar">0 / 6</p>

                <div style="
                    width:100%;
                    height:12px;
                    background:#222;
                    border-radius:20px;
                    overflow:hidden;
                    margin:15px 0;
                ">
                    <div id="barra-progreso-pulsar"
                         style="
                            width:0%;
                            height:100%;
                            background:#9b80ff;
                            transition:width .3s;
                         ">
                    </div>
                </div>

                <p id="estado-pulsar">
                    Esperando entrada...
                </p>

                <div id="mensaje-pulsar"
                     style="display:none;margin-top:25px;">

                    <hr>

                    <h2>🌌 MENSAJE EXTRATERRESTRE</h2>

                    <p>Vorr kha'zun... Threx ul'ma vorak.</p>

                    <p>Zha'thul en qor, akh'ra ven shuul.</p>

                    <p>Korr va'zhak ∴ Nuur thal vek.</p>

                    <p>Sha'kor ul drax en'thar.</p>

                    <p>Vek'thor nax... Qor'zul ith vekh.</p>

                    <h2>⟊⟁ ZHA'KOR VORR ⟁⟊</h2>

                    <hr>

                    <p>ORIGEN: PSR B1919+21</p>
                    <p>IDIOMA: DESCONOCIDO</p>

                    <p style="color:#ff9d9d;">
                        TRADUCCIÓN NO DISPONIBLE
                    </p>

                    <p>TRANSMISIÓN INTERRUMPIDA.</p>

                </div>

                <button id="cerrar-secreto">
                    CERRAR TRANSMISIÓN
                </button>

            </div>
        `;

        document.body.appendChild(secreto);

        const panel = secreto.querySelector("#panel-pulsar");
        const barraMover = secreto.querySelector("#barra-mover-pulsar");

        const secuencia = secreto.querySelector("#secuencia-pulsar");
        const teclaActual = secreto.querySelector("#tecla-actual");
        const progreso = secreto.querySelector("#progreso-pulsar");
        const barraProgreso = secreto.querySelector("#barra-progreso-pulsar");
        const estado = secreto.querySelector("#estado-pulsar");
        const mensaje = secreto.querySelector("#mensaje-pulsar");

        const codigoCorrecto = "ZHAKOR";
        let posicion = 0;
        let terminado = false;

        function actualizarSecuencia() {
            secuencia.innerHTML = "";

            for (let i = 0; i < codigoCorrecto.length; i++) {
                const casilla = document.createElement("span");

                casilla.textContent =
                    i < posicion ? codigoCorrecto[i] : "?";

                casilla.style.cssText = `
                    display:inline-flex;
                    justify-content:center;
                    align-items:center;
                    width:38px;
                    height:42px;
                    border:1px solid #9b80ff;
                    border-radius:8px;
                    font-size:20px;
                    background:rgba(120,90,255,.15);
                `;

                secuencia.appendChild(casilla);
            }

            teclaActual.textContent =
                codigoCorrecto[posicion] || "✓";

            progreso.textContent =
                `${posicion} / ${codigoCorrecto.length}`;

            barraProgreso.style.width =
                `${(posicion / codigoCorrecto.length) * 100}%`;
        }

        function descifrar(event) {
            if (terminado || !/^[a-zA-Z]$/.test(event.key)) return;

            const tecla = event.key.toUpperCase();

            if (tecla === codigoCorrecto[posicion]) {
                posicion++;

                estado.textContent = "✓ Fragmento recibido.";
                actualizarSecuencia();

                if (posicion === codigoCorrecto.length) {
                    terminado = true;
                    estado.textContent = "¡TRANSMISIÓN DESCIFRADA!";

                    mensaje.style.display = "block";

                    mensaje.scrollIntoView({
                        behavior: "smooth",
                        block: "nearest"
                    });
                }

            } else {
                posicion = 0;
                estado.textContent = "✕ Señal incorrecta. Reiniciando...";
                actualizarSecuencia();
            }
        }

        document.addEventListener("keydown", descifrar);

        const limpiarMovimiento = hacerMovible(panel, barraMover);

        actualizarSecuencia();

        cerrarVentana(secreto, () => {
            document.removeEventListener("keydown", descifrar);
            limpiarMovimiento();
        });
    }


    // ==========================================
    // CÓDIGO: ANDRÓMEDA
    // ==========================================

    function mostrarAndromeda() {
        const secreto = document.createElement("div");
        secreto.id = "secreto-cosmos";

        secreto.innerHTML = `
            <div class="secreto-contenido" id="panel-andromeda">

                <div id="barra-mover-andromeda"
                     style="
                        cursor:grab;
                        touch-action:none;
                        user-select:none;
                        padding:12px;
                        background:rgba(90,70,180,.25);
                        border-radius:10px;
                        margin-bottom:18px;
                        text-align:center;
                     ">
                    ⠿ ARRASTRA ESTA BARRA PARA MOVER LA TRANSMISIÓN
                </div>

                <h1>📡 TRANSMISIÓN INTERGALÁCTICA</h1>

                <h2>SEÑAL RECIBIDA DESDE ANDRÓMEDA</h2>

                <p>Origen: Galaxia de Andrómeda (M31)</p>

                <p>Distancia aproximada: 2,5 millones de años luz.</p>

                <p style="color:#b8a7ff;">
                    ADVERTENCIA: el mensaje está fragmentado.
                    Completa las tres fases para reconstruirlo.
                </p>

                <hr>

                <h2 id="titulo-fase">FASE 1: IDENTIFICACIÓN</h2>

                <p id="descripcion-fase">
                    La señal contiene una secuencia de caracteres.
                    Escríbelos en el orden indicado.
                </p>

                <div id="secuencia-andromeda"
                     style="
                        display:flex;
                        justify-content:center;
                        flex-wrap:wrap;
                        gap:8px;
                        margin:20px 0;
                     ">
                </div>

                <h2 id="tecla-andromeda"
                    style="font-size:42px;color:#a99aff;">
                    A
                </h2>

                <p id="progreso-andromeda">Fase 1 de 3</p>

                <div style="
                    width:100%;
                    height:12px;
                    background:#222;
                    border-radius:20px;
                    overflow:hidden;
                    margin:15px 0;
                ">
                    <div id="barra-andromeda"
                         style="
                            width:0%;
                            height:100%;
                            background:#9b80ff;
                            transition:width .3s;
                         ">
                    </div>
                </div>

                <p id="estado-andromeda">
                    Esperando entrada...
                </p>

                <div id="pista-andromeda"
                     style="
                        padding:12px;
                        background:rgba(130,110,255,.12);
                        border-radius:10px;
                        margin-top:15px;
                     ">
                    Pista: observa las letras que aparecen.
                </div>

                <div id="mensaje-final-andromeda"
                     style="display:none;margin-top:25px;">

                    <hr>

                    <h1>🌌 TRANSMISIÓN RECONSTRUIDA</h1>

                    <h2>MENSAJE DE ANDRÓMEDA</h2>

                    <p style="color:#c9baff;">
                        Zor'eth vaal... Nuur ka'them.
                    </p>

                    <p>
                        Thar vel'kor en shaa.
                        Vek'thar ul nox.
                    </p>

                    <p>
                        Azh mor'ra keluun.
                        Qor ven'thal... Zha nuur.
                    </p>

                    <p>
                        Ith'kar vel shuun.
                        Naal vek'thor en dra.
                    </p>

                    <p>⟁ VORR ZHAK'THUL ⟁</p>

                    <hr>

                    <p>PROCEDENCIA: GALAXIA DE ANDRÓMEDA</p>
                    <p>IDIOMA: DESCONOCIDO</p>

                    <p style="color:#ff9d9d;">
                        TRADUCCIÓN NO DISPONIBLE
                    </p>

                    <p>
                        Último fragmento recibido:
                        "No busquéis el origen de la señal..."
                    </p>

                    <p>TRANSMISIÓN INTERRUMPIDA.</p>

                </div>

                <button id="cerrar-secreto">
                    CERRAR TRANSMISIÓN
                </button>

            </div>
        `;

        document.body.appendChild(secreto);

        const panel = secreto.querySelector("#panel-andromeda");
        const barraMover = secreto.querySelector("#barra-mover-andromeda");

        const secuenciaVisual = secreto.querySelector("#secuencia-andromeda");
        const teclaActual = secreto.querySelector("#tecla-andromeda");
        const progreso = secreto.querySelector("#progreso-andromeda");
        const barraProgreso = secreto.querySelector("#barra-andromeda");
        const estado = secreto.querySelector("#estado-andromeda");
        const titulo = secreto.querySelector("#titulo-fase");
        const descripcion = secreto.querySelector("#descripcion-fase");
        const pista = secreto.querySelector("#pista-andromeda");
        const mensajeFinal = secreto.querySelector("#mensaje-final-andromeda");

        const fases = [
            {
                nombre: "FASE 1: IDENTIFICACIÓN",
                descripcion: "Identifica el nombre oculto de la galaxia.",
                pista: "Pista: es la galaxia que envió la señal.",
                codigo: "ANDROMEDA"
            },
            {
                nombre: "FASE 2: FRECUENCIA",
                descripcion: "La señal cambió de frecuencia. Reconstruye el patrón.",
                pista: "Pista: sigue las letras que aparecen.",
                codigo: "PULSAR"
            },
            {
                nombre: "FASE 3: RESPUESTA",
                descripcion: "Última prueba. Introduce la clave de respuesta.",
                pista: "Pista: una palabra relacionada con el universo.",
                codigo: "COSMOS"
            }
        ];

        let faseActual = 0;
        let posicion = 0;
        let terminado = false;

        function dibujarSecuencia() {
            const fase = fases[faseActual];

            secuenciaVisual.innerHTML = "";

            for (let i = 0; i < fase.codigo.length; i++) {
                const casilla = document.createElement("span");

                casilla.textContent =
                    i < posicion ? fase.codigo[i] : "?";

                casilla.style.cssText = `
                    display:inline-flex;
                    justify-content:center;
                    align-items:center;
                    width:38px;
                    height:42px;
                    border:1px solid #9b80ff;
                    border-radius:8px;
                    font-size:20px;
                    font-weight:bold;
                    background:rgba(120,90,255,.15);
                `;

                secuenciaVisual.appendChild(casilla);
            }

            teclaActual.textContent =
                fase.codigo[posicion] || "✓";

            progreso.textContent =
                `Fase ${faseActual + 1} de 3 | ${posicion}/${fase.codigo.length}`;

            const total = fases.reduce(
                (suma, fase) => suma + fase.codigo.length,
                0
            );

            const completado = fases
                .slice(0, faseActual)
                .reduce((suma, fase) => suma + fase.codigo.length, 0)
                + posicion;

            barraProgreso.style.width =
                `${(completado / total) * 100}%`;
        }

        function iniciarFase() {
            const fase = fases[faseActual];

            titulo.textContent = fase.nombre;
            descripcion.textContent = fase.descripcion;
            pista.textContent = fase.pista;

            posicion = 0;
            estado.textContent = "Esperando entrada...";

            dibujarSecuencia();
        }

        function recibirTecla(event) {
            if (terminado || !/^[a-zA-Z]$/.test(event.key)) return;

            const fase = fases[faseActual];
            const tecla = event.key.toUpperCase();

            if (tecla === fase.codigo[posicion]) {
                posicion++;

                estado.textContent = "✓ Fragmento recibido correctamente.";

                dibujarSecuencia();

                if (posicion === fase.codigo.length) {
                    if (faseActual < fases.length - 1) {
                        estado.textContent =
                            "FRECUENCIA DESCIFRADA. CARGANDO SIGUIENTE FASE...";

                        faseActual++;

                        setTimeout(() => {
                            if (!secreto.isConnected || terminado) return;
                            iniciarFase();
                        }, 1000);

                    } else {
                        terminado = true;

                        estado.textContent = "¡TRANSMISIÓN RECONSTRUIDA!";
                        teclaActual.textContent = "✓";
                        barraProgreso.style.width = "100%";

                        mensajeFinal.style.display = "block";

                        mensajeFinal.scrollIntoView({
                            behavior: "smooth",
                            block: "nearest"
                        });
                    }
                }

            } else {
                posicion = 0;

                estado.textContent =
                    "✕ SEÑAL INCORRECTA. FASE REINICIADA.";

                dibujarSecuencia();
            }
        }

        document.addEventListener("keydown", recibirTecla);

        const limpiarMovimiento = hacerMovible(panel, barraMover);

        iniciarFase();

        cerrarVentana(secreto, () => {
            document.removeEventListener("keydown", recibirTecla);
            limpiarMovimiento();
        });
    }

});
