
document.addEventListener("DOMContentLoaded", () => {

    // ==========================================
    // TERMINAL SECRETA
    // ==========================================

    const entrada = document.getElementById("codigo-secreto");
    const boton = document.getElementById("comprobar-codigo");
    const respuesta = document.getElementById("respuesta-secreta");

    const codigos = {
        cosmos: mostrarSecreto,
        bigbang: mostrarBigBang,
        pulsar: mostrarPulsar,
        andromeda: mostrarAndromeda,
        blackhole: mostrarBlackHole
    };

    if (entrada && boton && respuesta) {
        boton.addEventListener("click", comprobarCodigo);
        entrada.addEventListener("keydown", event => {
            if (event.key === "Enter") comprobarCodigo();
        });
    }

    function comprobarCodigo() {
        const codigo = entrada.value.trim().toLowerCase();

        if (!codigos[codigo]) {
            respuesta.textContent = "Código desconocido. Acceso denegado.";
            return;
        }

        // Evitar abrir varias ventanas simultáneamente.
        if (document.getElementById("secreto-cosmos")) {
            respuesta.textContent = "Ya existe una transmisión abierta.";
            return;
        }

        codigos[codigo]();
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
            if (event.pointerType === "mouse" && event.button !== 0) return;

            moviendo = true;
            punteroActivo = event.pointerId;

            inicioX = event.clientX - posicionX;
            inicioY = event.clientY - posicionY;

            barra.style.cursor = "grabbing";

            try {
                barra.setPointerCapture(event.pointerId);
            } catch (error) {}

            event.preventDefault();
        }

        function mover(event) {
            if (!moviendo || event.pointerId !== punteroActivo) return;

            posicionX = event.clientX - inicioX;
            posicionY = event.clientY - inicioY;

            posicionX = Math.max(
                -window.innerWidth / 2,
                Math.min(window.innerWidth / 2, posicionX)
            );

            posicionY = Math.max(
                -window.innerHeight / 2,
                Math.min(window.innerHeight / 2, posicionY)
            );

            panel.style.left = `${posicionX}px`;
            panel.style.top = `${posicionY}px`;
        }

        function terminar(event) {
            if (event.pointerId !== punteroActivo) return;
            perderPuntero();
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
    // SISTEMA DE BOTONES TÁCTILES
    // ==========================================

    function crearBotonTactil(contenedor, accion) {
        const boton = document.createElement("button");

        boton.type = "button";
        boton.textContent = "TOCAR PARA CONTINUAR";

        boton.style.cssText = `
            display:block;
            width:100%;
            max-width:320px;
            margin:15px auto;
            padding:16px;
            border:1px solid #a99aff;
            border-radius:12px;
            background:rgba(120,90,255,.2);
            color:white;
            font-size:18px;
            font-weight:bold;
            cursor:pointer;
            touch-action:manipulation;
        `;

        boton.addEventListener("click", accion);
        contenedor.appendChild(boton);

        return {
            actualizar(texto, deshabilitado = false) {
                boton.textContent = texto;
                boton.disabled = deshabilitado;
                boton.style.opacity = deshabilitado ? "0.5" : "1";
            }
        };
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
                <button id="cerrar-secreto">CERRAR</button>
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
                <p>Este acontecimiento es conocido como el Big Bang.</p>
                <p>ARCHIVO: BB-001</p>
                <p>ESTADO: INFORMACIÓN DESCLASIFICADA</p>
                <button id="cerrar-secreto">CERRAR ARCHIVO</button>
            </div>
        `;

        document.body.appendChild(secreto);
        cerrarVentana(secreto);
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
                     style="cursor:grab;touch-action:none;user-select:none;padding:12px;background:rgba(90,70,180,.25);border-radius:10px;margin-bottom:18px;text-align:center;">
                    ⠿ ARRASTRA AQUÍ PARA MOVER LA VENTANA
                </div>

                <h1>📡 TRANSMISIÓN DETECTADA</h1>
                <h2>SEÑAL PROCEDENTE DE PSR B1919+21</h2>

                <p>
                    Un púlsar ha emitido una secuencia desconocida.
                    Introduce las teclas en el orden indicado.
                </p>

                <div id="secuencia-pulsar"
                     style="display:flex;justify-content:center;gap:8px;flex-wrap:wrap;margin:20px 0;">
                </div>

                <h2 id="tecla-actual" style="font-size:42px;color:#a99aff;">Z</h2>
                <p id="progreso-pulsar">0 / 6</p>

                <div style="width:100%;height:12px;background:#222;border-radius:20px;overflow:hidden;margin:15px 0;">
                    <div id="barra-progreso-pulsar"
                         style="width:0%;height:100%;background:#9b80ff;transition:width .3s;">
                    </div>
                </div>

                <p id="estado-pulsar">Esperando entrada...</p>

                <div id="mensaje-pulsar" style="display:none;margin-top:25px;">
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
                    <p style="color:#ff9d9d;">TRADUCCIÓN NO DISPONIBLE</p>
                    <p>TRANSMISIÓN INTERRUMPIDA.</p>
                </div>

                <button id="cerrar-secreto">CERRAR TRANSMISIÓN</button>
            </div>
        `;

        document.body.appendChild(secreto);

        const panel = secreto.querySelector("#panel-pulsar");
        const secuencia = secreto.querySelector("#secuencia-pulsar");
        const teclaActual = secreto.querySelector("#tecla-actual");
        const progreso = secreto.querySelector("#progreso-pulsar");
        const barraProgreso = secreto.querySelector("#barra-progreso-pulsar");
        const estado = secreto.querySelector("#estado-pulsar");
        const mensaje = secreto.querySelector("#mensaje-pulsar");

        const codigoCorrecto = "ZHAKOR";

        let posicion = 0;
        let terminado = false;
        let botonTactil = null;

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

            teclaActual.textContent = codigoCorrecto[posicion] || "✓";
            progreso.textContent = `${posicion} / ${codigoCorrecto.length}`;

            barraProgreso.style.width =
                `${(posicion / codigoCorrecto.length) * 100}%`;

            if (botonTactil) {
                botonTactil.actualizar(
                    terminado
                        ? "TRANSMISIÓN COMPLETADA"
                        : `TOCAR LETRA: ${codigoCorrecto[posicion]}`,
                    terminado
                );
            }
        }

        function procesarLetra(tecla) {
            if (terminado) return;

            if (tecla === codigoCorrecto[posicion]) {
                posicion++;
                estado.textContent = "✓ Fragmento recibido.";

                if (posicion === codigoCorrecto.length) {
                    terminado = true;
                    estado.textContent = "¡TRANSMISIÓN DESCIFRADA!";
                    mensaje.style.display = "block";

                    mensaje.scrollIntoView({
                        behavior: "smooth",
                        block: "nearest"
                    });
                }

                actualizarSecuencia();

            } else {
                posicion = 0;
                estado.textContent = "✕ Señal incorrecta. Reiniciando...";
                actualizarSecuencia();
            }
        }

        function descifrar(event) {
            if (!/^[a-zA-Z]$/.test(event.key)) return;
            procesarLetra(event.key.toUpperCase());
        }

        botonTactil = crearBotonTactil(panel, () => {
            if (!terminado) {
                procesarLetra(codigoCorrecto[posicion]);
            }
        });

        document.addEventListener("keydown", descifrar);

        const limpiarMovimiento = hacerMovible(
            panel,
            secreto.querySelector("#barra-mover-pulsar")
        );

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
                     style="cursor:grab;touch-action:none;user-select:none;padding:12px;background:rgba(90,70,180,.25);border-radius:10px;margin-bottom:18px;text-align:center;">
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
                <p id="descripcion-fase"></p>

                <div id="secuencia-andromeda"
                     style="display:flex;justify-content:center;flex-wrap:wrap;gap:8px;margin:20px 0;">
                </div>

                <h2 id="tecla-andromeda" style="font-size:42px;color:#a99aff;">A</h2>
                <p id="progreso-andromeda">Fase 1 de 3</p>

                <div style="width:100%;height:12px;background:#222;border-radius:20px;overflow:hidden;margin:15px 0;">
                    <div id="barra-andromeda"
                         style="width:0%;height:100%;background:#9b80ff;transition:width .3s;">
                    </div>
                </div>

                <p id="estado-andromeda">Esperando entrada...</p>

                <div id="pista-andromeda"
                     style="padding:12px;background:rgba(130,110,255,.12);border-radius:10px;margin-top:15px;">
                </div>

                <div id="mensaje-final-andromeda" style="display:none;margin-top:25px;">
                    <hr>
                    <h1>🌌 TRANSMISIÓN RECONSTRUIDA</h1>
                    <h2>MENSAJE DE ANDRÓMEDA</h2>
                    <p style="color:#c9baff;">Zor'eth vaal... Nuur ka'them.</p>
                    <p>Thar vel'kor en shaa. Vek'thar ul nox.</p>
                    <p>Azh mor'ra keluun. Qor ven'thal... Zha nuur.</p>
                    <p>Ith'kar vel shuun. Naal vek'thor en dra.</p>
                    <p>⟁ VORR ZHAK'THUL ⟁</p>
                    <hr>
                    <p>PROCEDENCIA: GALAXIA DE ANDRÓMEDA</p>
                    <p>IDIOMA: DESCONOCIDO</p>
                    <p style="color:#ff9d9d;">TRADUCCIÓN NO DISPONIBLE</p>
                    <p>Último fragmento recibido: "No busquéis el origen de la señal..."</p>
                    <p>TRANSMISIÓN INTERRUMPIDA.</p>
                </div>

                <button id="cerrar-secreto">CERRAR TRANSMISIÓN</button>
            </div>
        `;

        document.body.appendChild(secreto);

        const panel = secreto.querySelector("#panel-andromeda");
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
        let cambioPendiente = null;
        let botonTactil = null;

        function dibujarSecuencia() {
            const fase = fases[faseActual];
            secuenciaVisual.innerHTML = "";

            for (let i = 0; i < fase.codigo.length; i++) {
                const casilla = document.createElement("span");
                casilla.textContent = i < posicion ? fase.codigo[i] : "?";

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

            teclaActual.textContent = fase.codigo[posicion] || "✓";

            progreso.textContent =
                `Fase ${faseActual + 1} de 3 | ${posicion}/${fase.codigo.length}`;

            const total = fases.reduce(
                (suma, fase) => suma + fase.codigo.length, 0
            );

            const completado = fases.slice(0, faseActual)
                .reduce((suma, fase) => suma + fase.codigo.length, 0)
                + posicion;

            barraProgreso.style.width =
                `${(completado / total) * 100}%`;

            if (botonTactil) {
                botonTactil.actualizar(
                    terminado
                        ? "TRANSMISIÓN COMPLETADA"
                        : `TOCAR LETRA: ${fase.codigo[posicion]}`,
                    terminado
                );
            }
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

        function procesarLetra(tecla) {
            if (terminado) return;

            const fase = fases[faseActual];

            if (tecla === fase.codigo[posicion]) {
                posicion++;
                estado.textContent = "✓ Fragmento recibido correctamente.";
                dibujarSecuencia();

                if (posicion === fase.codigo.length) {
                    if (faseActual < fases.length - 1) {
                        estado.textContent =
                            "FRECUENCIA DESCIFRADA. CARGANDO SIGUIENTE FASE...";

                        faseActual++;

                        cambioPendiente = setTimeout(() => {
                            if (!secreto.isConnected || terminado) return;
                            iniciarFase();
                        }, 1000);

                    } else {
                        terminado = true;
                        estado.textContent = "¡TRANSMISIÓN RECONSTRUIDA!";
                        teclaActual.textContent = "✓";
                        barraProgreso.style.width = "100%";
                        mensajeFinal.style.display = "block";

                        dibujarSecuencia();

                        mensajeFinal.scrollIntoView({
                            behavior: "smooth",
                            block: "nearest"
                        });
                    }
                }

            } else {
                posicion = 0;
                estado.textContent = "✕ SEÑAL INCORRECTA. FASE REINICIADA.";
                dibujarSecuencia();
            }
        }

        function recibirTecla(event) {
            if (!/^[a-zA-Z]$/.test(event.key)) return;
            procesarLetra(event.key.toUpperCase());
        }

        botonTactil = crearBotonTactil(panel, () => {
            if (!terminado) {
                procesarLetra(fases[faseActual].codigo[posicion]);
            }
        });

        document.addEventListener("keydown", recibirTecla);

        const limpiarMovimiento = hacerMovible(
            panel,
            secreto.querySelector("#barra-mover-andromeda")
        );

        iniciarFase();

        cerrarVentana(secreto, () => {
            document.removeEventListener("keydown", recibirTecla);
            limpiarMovimiento();

            if (cambioPendiente !== null) {
                clearTimeout(cambioPendiente);
            }
        });
    }

    // ==========================================
    // CÓDIGO: BLACK HOLE
    // ==========================================

    function mostrarBlackHole() {
        const secreto = document.createElement("div");
        secreto.id = "secreto-cosmos";

        secreto.innerHTML = `
            <div class="secreto-contenido" id="panel-blackhole"
                 style="width:min(850px,90vw);">

                <div id="barra-mover-blackhole"
                     style="cursor:grab;touch-action:none;user-select:none;padding:12px;background:rgba(90,70,180,.25);border-radius:10px;margin-bottom:15px;text-align:center;">
                    ⠿ ARRASTRA AQUÍ PARA MOVER LA VENTANA
                </div>

                <h1>🕳️ BLACK HOLE</h1>
                <h2>PROTOCOLO DE ESCAPE</h2>

                <p style="color:#ff9292;">
                    ⚠ ALERTA: CAMPO GRAVITACIONAL EXTREMO
                </p>

                <p>
                    Tu nave ha quedado atrapada cerca de un agujero negro.
                    Escapa antes de que la gravedad te alcance.
                </p>

                <div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;margin:12px 0;">
                    <strong id="estado-juego">ESTADO: PREPARADO</strong>
                    <strong id="energia-juego">ENERGÍA: 100%</strong>
                </div>

                <div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;margin:8px 0;">
                    <strong id="cronometro-juego">TIEMPO: 0.0 s</strong>
                    <strong id="puntuacion-juego">PUNTOS: 0</strong>
                </div>

                <div style="width:100%;height:12px;background:#222;border-radius:20px;overflow:hidden;margin-bottom:15px;">
                    <div id="barra-energia"
                         style="width:100%;height:100%;background:#53e6a0;transition:width .15s;">
                    </div>
                </div>

                <canvas id="canvas-blackhole"
                        width="760"
                        height="420"
                        style="display:block;width:100%;max-width:760px;margin:auto;border:1px solid #6655a8;border-radius:12px;background:#050713;touch-action:none;">
                </canvas>

                <p style="text-align:center;margin-top:12px;">
                    <strong>CONTROLES:</strong>
                    W = arriba · S = abajo · A = izquierda · D = derecha
                </p>

                <div id="controles-tactiles-blackhole"
                     style="display:grid;grid-template-columns:repeat(3,65px);grid-template-rows:repeat(2,55px);justify-content:center;gap:8px;margin:15px auto;touch-action:none;">
                </div>

                <p id="mensaje-juego" style="text-align:center;color:#b9aaff;">
                    Pulsa INICIAR MISIÓN para comenzar.
                </p>

                <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;margin:15px 0;">
                    <button id="iniciar-blackhole">🚀 INICIAR MISIÓN</button>
                    <button id="reiniciar-blackhole">↻ REINICIAR</button>
                </div>

                <div id="resultado-blackhole" style="display:none;text-align:center;margin:20px 0;">
                    <hr>
                    <h1 id="titulo-resultado"></h1>
                    <p id="texto-resultado"></p>
                    <p id="tiempo-final"></p>
                    <p id="puntos-final"></p>
                    <p id="record-final"></p>
                </div>

                <button id="cerrar-secreto">CERRAR MISIÓN</button>
            </div>
        `;

        document.body.appendChild(secreto);

        const panel = secreto.querySelector("#panel-blackhole");
        const barraMover = secreto.querySelector("#barra-mover-blackhole");
        const canvas = secreto.querySelector("#canvas-blackhole");
        const ctx = canvas.getContext("2d");

        const estado = secreto.querySelector("#estado-juego");
        const energiaTexto = secreto.querySelector("#energia-juego");
        const barraEnergia = secreto.querySelector("#barra-energia");
        const cronometro = secreto.querySelector("#cronometro-juego");
        const puntuacionTexto = secreto.querySelector("#puntuacion-juego");
        const mensaje = secreto.querySelector("#mensaje-juego");

        const botonIniciar = secreto.querySelector("#iniciar-blackhole");
        const botonReiniciar = secreto.querySelector("#reiniciar-blackhole");
        const controlesTactiles = secreto.querySelector("#controles-tactiles-blackhole");

        const resultado = secreto.querySelector("#resultado-blackhole");
        const tituloResultado = secreto.querySelector("#titulo-resultado");
        const textoResultado = secreto.querySelector("#texto-resultado");
        const tiempoFinal = secreto.querySelector("#tiempo-final");
        const puntosFinal = secreto.querySelector("#puntos-final");
        const recordFinal = secreto.querySelector("#record-final");

        const W = canvas.width;
        const H = canvas.height;

        const agujero = { x: 385, y: 215, radio: 48 };
        const portal = { x: 700, y: 75, radio: 30 };

        const nave = {
            x: 90,
            y: 215,
            vx: 0,
            vy: 0,
            radio: 12,
            angulo: 0
        };

        const teclas = {
            w: false,
            a: false,
            s: false,
            d: false
        };

        let energia = 100;
        let jugando = false;
        let terminado = false;
        let cinematicaPlasma = false;
        let animacion = null;
        let ultimoTiempo = 0;
        let tiempo = 0;
        let puntos = 0;
        let tiempoPlasma = 0;
        let particulasPlasma = [];

        const CLAVE_RECORD = "cosmosInfiniteBlackHoleRecord";

        function obtenerRecord() {
            try {
                return Number(localStorage.getItem(CLAVE_RECORD)) || 0;
            } catch (error) {
                return 0;
            }
        }

        let record = obtenerRecord();

        const estrellas = Array.from({ length: 100 }, () => ({
            x: Math.random() * W,
            y: Math.random() * H,
            tamano: Math.random() * 2 + 0.5,
            brillo: Math.random()
        }));

        const posicionesAsteroides = [
            [230, 100],
            [540, 300],
            [160, 330],
            [570, 120],
            [320, 60]
        ];

        const asteroides = [
            { x: 230, y: 100, radio: 13, vx: 0.4, vy: 0.7 },
            { x: 540, y: 300, radio: 17, vx: -0.6, vy: 0.5 },
            { x: 160, y: 330, radio: 11, vx: 0.7, vy: -0.5 },
            { x: 570, y: 120, radio: 12, vx: -0.5, vy: -0.6 },
            { x: 320, y: 60, radio: 10, vx: 0.6, vy: 0.4 }
        ];

        // ==========================================
        // CONTROLES TÁCTILES
        // ==========================================

        function crearControlDireccion(texto, tecla, columna, fila) {
            const boton = document.createElement("button");

            boton.type = "button";
            boton.textContent = texto;

            boton.style.cssText = `
                grid-column:${columna};
                grid-row:${fila};
                width:65px;
                height:55px;
                border:1px solid #a99aff;
                border-radius:12px;
                background:rgba(120,90,255,.25);
                color:white;
                font-size:24px;
                font-weight:bold;
                touch-action:none;
                user-select:none;
                -webkit-user-select:none;
            `;

            function presionar(event) {
                event.preventDefault();

                if (!jugando) return;

                teclas[tecla] = true;

                try {
                    boton.setPointerCapture(event.pointerId);
                } catch (error) {}
            }

            function soltar() {
                teclas[tecla] = false;
            }

            boton.addEventListener("pointerdown", presionar);
            boton.addEventListener("pointerup", soltar);
            boton.addEventListener("pointercancel", soltar);
            boton.addEventListener("lostpointercapture", soltar);

            controlesTactiles.appendChild(boton);

            return soltar;
        }

        const limpiarControlesTactiles = [
            crearControlDireccion("↑", "w", 2, 1),
            crearControlDireccion("←", "a", 1, 2),
            crearControlDireccion("↓", "s", 2, 2),
            crearControlDireccion("→", "d", 3, 2)
        ];

        // ==========================================
        // TIEMPO Y PUNTUACIÓN
        // ==========================================

        function formatoTiempo(valor) {
            return `${valor.toFixed(1)} s`;
        }

        function calcularPuntos(victoria) {
            const supervivencia = Math.floor(tiempo * 10);
            const bono = victoria ? 500 : 0;
            return supervivencia + bono;
        }

        function actualizarPuntuacion() {
            puntos = Math.floor(tiempo * 10);
            puntuacionTexto.textContent = `PUNTOS: ${puntos}`;
            cronometro.textContent = `TIEMPO: ${formatoTiempo(tiempo)}`;
        }

        // ==========================================
        // DIBUJADO DEL ESCENARIO
        // ==========================================

        function dibujarEstrellas() {
            estrellas.forEach(e => {
                ctx.globalAlpha =
                    0.4 + Math.sin(tiempo * 2 + e.brillo * 10) * 0.3;

                ctx.fillStyle = "#ffffff";
                ctx.beginPath();
                ctx.arc(e.x, e.y, e.tamano, 0, Math.PI * 2);
                ctx.fill();
            });

            ctx.globalAlpha = 1;
        }

        function dibujarAgujeroNegro() {
            const pulso = Math.sin(tiempo * 2) * 4;

            const brillo = ctx.createRadialGradient(
                agujero.x, agujero.y, 30,
                agujero.x, agujero.y, 120 + pulso
            );

            brillo.addColorStop(0, "rgba(0,0,0,0)");
            brillo.addColorStop(0.35, "rgba(120,40,255,0.22)");
            brillo.addColorStop(0.65, "rgba(255,100,30,0.17)");
            brillo.addColorStop(1, "rgba(0,0,0,0)");

            ctx.fillStyle = brillo;
            ctx.beginPath();
            ctx.arc(agujero.x, agujero.y, 125 + pulso, 0, Math.PI * 2);
            ctx.fill();

            ctx.save();
            ctx.translate(agujero.x, agujero.y);
            ctx.rotate(tiempo * 0.45);

            ctx.strokeStyle = "rgba(255,120,40,0.9)";
            ctx.lineWidth = 12;
            ctx.beginPath();
            ctx.ellipse(0, 0, 88, 28, 0, 0, Math.PI * 2);
            ctx.stroke();

            ctx.strokeStyle = "rgba(255,220,120,0.85)";
            ctx.lineWidth = 5;
            ctx.beginPath();
            ctx.ellipse(0, 0, 75, 23, 0, 0, Math.PI * 2);
            ctx.stroke();

            ctx.strokeStyle = "rgba(130,90,255,0.8)";
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.ellipse(0, 0, 105, 35, 0, 0, Math.PI * 2);
            ctx.stroke();

            ctx.restore();

            const centro = ctx.createRadialGradient(
                agujero.x - 12, agujero.y - 12, 2,
                agujero.x, agujero.y, agujero.radio
            );

            centro.addColorStop(0, "#000000");
            centro.addColorStop(0.8, "#02020a");
            centro.addColorStop(1, "#100b20");

            ctx.fillStyle = centro;
            ctx.beginPath();
            ctx.arc(
                agujero.x,
                agujero.y,
                agujero.radio + pulso * 0.2,
                0,
                Math.PI * 2
            );
            ctx.fill();

            ctx.strokeStyle = "rgba(190,150,255,0.7)";
            ctx.lineWidth = 2;
            ctx.stroke();
        }

        function dibujarPortal() {
            const pulso = Math.sin(tiempo * 4) * 5;

            ctx.save();
            ctx.translate(portal.x, portal.y);
            ctx.rotate(tiempo);

            ctx.strokeStyle = "#55ffb5";
            ctx.lineWidth = 4;
            ctx.shadowBlur = 18;
            ctx.shadowColor = "#55ffb5";

            ctx.beginPath();
            ctx.arc(0, 0, portal.radio + pulso, 0, Math.PI * 2);
            ctx.stroke();

            ctx.strokeStyle = "#a5ffe0";
            ctx.lineWidth = 2;

            ctx.beginPath();
            ctx.arc(0, 0, portal.radio - 10, 0, Math.PI * 2);
            ctx.stroke();

            ctx.restore();
            ctx.shadowBlur = 0;

            ctx.fillStyle = "#75ffc4";
            ctx.font = "bold 13px Arial";
            ctx.textAlign = "center";
            ctx.fillText("SALIDA", portal.x, portal.y + 52);
        }

        function dibujarAsteroides() {
            asteroides.forEach(a => {
                ctx.save();
                ctx.translate(a.x, a.y);
                ctx.rotate(tiempo * 0.5);

                ctx.fillStyle = "#77758b";
                ctx.strokeStyle = "#b4a9c9";
                ctx.lineWidth = 2;

                ctx.beginPath();
                ctx.moveTo(-a.radio, -a.radio * 0.4);
                ctx.lineTo(-a.radio * 0.5, -a.radio);
                ctx.lineTo(a.radio * 0.7, -a.radio * 0.8);
                ctx.lineTo(a.radio, 0);
                ctx.lineTo(a.radio * 0.5, a.radio);
                ctx.lineTo(-a.radio * 0.8, a.radio * 0.7);
                ctx.closePath();

                ctx.fill();
                ctx.stroke();
                ctx.restore();
            });
        }

        function dibujarNave() {
            const dx = agujero.x - nave.x;
            const dy = agujero.y - nave.y;
            const distancia = Math.hypot(dx, dy);

            const intensidad = Math.max(
                0,
                Math.min(1, (155 - distancia) / 115)
            );

            const estiramiento = 1 + intensidad * 3.2;
            const adelgazamiento = 1 - intensidad * 0.55;
            const anguloGravedad = Math.atan2(dy, dx);

            ctx.save();
            ctx.translate(nave.x, nave.y);
            ctx.rotate(anguloGravedad);

            if (intensidad > 0.15) {
                ctx.shadowBlur = 12 + intensidad * 25;
                ctx.shadowColor = "#ff8a36";
            }

            ctx.fillStyle = intensidad > 0.5 ? "#fff1a0" : "#ff9d42";
            ctx.beginPath();
            ctx.moveTo(-12 * estiramiento, -5 * adelgazamiento);
            ctx.lineTo(
                -25 * estiramiento - Math.random() * 5,
                0
            );
            ctx.lineTo(-12 * estiramiento, 5 * adelgazamiento);
            ctx.fill();

            ctx.fillStyle = "#dce8ff";
            ctx.strokeStyle = intensidad > 0.5 ? "#ffb45c" : "#8caaff";
            ctx.lineWidth = 2;

            ctx.beginPath();
            ctx.moveTo(19 * estiramiento, 0);
            ctx.lineTo(-12 * estiramiento, -11 * adelgazamiento);
            ctx.lineTo(-8 * estiramiento, 0);
            ctx.lineTo(-12 * estiramiento, 11 * adelgazamiento);
            ctx.closePath();

            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = "#4be7ff";
            ctx.beginPath();
            ctx.ellipse(
                3 * estiramiento,
                0,
                4 * estiramiento,
                4 * adelgazamiento,
                0,
                0,
                Math.PI * 2
            );
            ctx.fill();

            ctx.restore();
            ctx.shadowBlur = 0;
        }

        function dibujarParticulasPlasma() {
            particulasPlasma.forEach(p => {
                ctx.globalAlpha = Math.max(0, p.vida);
                ctx.fillStyle = p.color;
                ctx.shadowBlur = 12;
                ctx.shadowColor = p.color;

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.radio, 0, Math.PI * 2);
                ctx.fill();
            });

            ctx.globalAlpha = 1;
            ctx.shadowBlur = 0;
        }

        function dibujarEscena() {
            ctx.clearRect(0, 0, W, H);

            ctx.fillStyle = "#050713";
            ctx.fillRect(0, 0, W, H);

            dibujarEstrellas();
            dibujarPortal();
            dibujarAsteroides();
            dibujarAgujeroNegro();

            if (!cinematicaPlasma) {
                dibujarNave();
            } else {
                dibujarParticulasPlasma();
            }

            ctx.fillStyle = "rgba(255,255,255,0.65)";
            ctx.font = "12px Arial";
            ctx.textAlign = "left";
            ctx.fillText("SECTOR: HORIZONTE DE SUCESOS", 15, 22);
        }

        // ==========================================
        // ENERGÍA Y RÉCORD
        // ==========================================

        function actualizarHUD() {
            energia = Math.max(0, Math.min(100, energia));

            energiaTexto.textContent = `ENERGÍA: ${Math.ceil(energia)}%`;
            barraEnergia.style.width = `${energia}%`;

            if (energia > 55) {
                barraEnergia.style.background = "#53e6a0";
            } else if (energia > 25) {
                barraEnergia.style.background = "#ffbd4a";
            } else {
                barraEnergia.style.background = "#ff5555";
            }
        }

        function guardarRecord(puntuacion) {
            if (puntuacion > record) {
                record = puntuacion;

                try {
                    localStorage.setItem(CLAVE_RECORD, String(record));
                } catch (error) {
                    console.warn("No se pudo guardar el récord.", error);
                }

                return true;
            }

            return false;
        }

        // ==========================================
        // RESULTADO DE LA MISIÓN
        // ==========================================

        function mostrarResultado(victoria) {
            jugando = false;
            cinematicaPlasma = false;
            terminado = true;
            perderFoco();

            const puntuacionFinal = calcularPuntos(victoria);
            const nuevoRecord = guardarRecord(puntuacionFinal);

            puntos = puntuacionFinal;
            puntuacionTexto.textContent = `PUNTOS: ${puntos}`;

            if (victoria) {
                estado.textContent = "ESTADO: MISIÓN COMPLETADA";
                tituloResultado.textContent = "🚀 ¡ESCAPASTE!";
                textoResultado.textContent =
                    "Has llegado al portal y escapado del agujero negro. ¡La nave está a salvo!";
                mensaje.textContent = "PORTAL ALCANZADO. MISIÓN EXITOSA.";
            } else {
                estado.textContent = "ESTADO: MISIÓN FALLIDA";
                tituloResultado.textContent = "🕳️ NAVE CONSUMIDA";
                textoResultado.textContent =
                    "La gravedad terminó dominando la nave. Sus sistemas se convirtieron en una nube de plasma.";
                mensaje.textContent = "SEÑAL PERDIDA EN EL HORIZONTE DE SUCESOS.";
            }

            tiempoFinal.textContent =
                `TIEMPO DE SUPERVIVENCIA: ${formatoTiempo(tiempo)}`;

            puntosFinal.textContent =
                `PUNTUACIÓN FINAL: ${puntuacionFinal} puntos`;

            recordFinal.textContent = nuevoRecord
                ? `🏆 ¡NUEVO RÉCORD! ${record} puntos`
                : `RÉCORD PERSONAL: ${record} puntos`;

            resultado.style.display = "block";
            botonIniciar.textContent = "VOLVER A JUGAR";
        }

        // ==========================================
        // EFECTO DE PLASMA
        // ==========================================

        function iniciarPlasma() {
            if (cinematicaPlasma || terminado) return;

            jugando = false;
            cinematicaPlasma = true;
            tiempoPlasma = 0;
            perderFoco();

            estado.textContent = "ESTADO: ESPAGUETIZACIÓN";
            mensaje.textContent =
                "⚠️ HORIZONTE DE SUCESOS ALCANZADO. NAVE DESINTEGRÁNDOSE...";

            particulasPlasma = [];

            for (let i = 0; i < 90; i++) {
                const angulo = Math.random() * Math.PI * 2;
                const velocidad = Math.random() * 4 + 1;

                particulasPlasma.push({
                    x: nave.x,
                    y: nave.y,
                    vx: Math.cos(angulo) * velocidad,
                    vy: Math.sin(angulo) * velocidad,
                    radio: Math.random() * 4 + 1,
                    vida: 1,
                    color: [
                        "#fff2a1",
                        "#ffb347",
                        "#ff6b35",
                        "#d68cff",
                        "#72eaff"
                    ][Math.floor(Math.random() * 5)]
                });
            }
        }

        function actualizarPlasma(factor) {
            tiempoPlasma += factor / 60;

            particulasPlasma.forEach(p => {
                p.x += p.vx * factor;
                p.y += p.vy * factor;

                p.vx *= 0.98;
                p.vy *= 0.98;

                p.vida -= 0.012 * factor;
                p.radio *= Math.pow(0.99, factor);
            });

            particulasPlasma = particulasPlasma.filter(p => p.vida > 0);

            if (tiempoPlasma > 2.2 || particulasPlasma.length === 0) {
                mostrarResultado(false);
            }
        }

        // ==========================================
        // FÍSICA DEL JUEGO
        // ==========================================

        function actualizar(factor) {
            if (!jugando) return;

            tiempo += factor / 60;
            actualizarPuntuacion();

            const aceleracion = 0.22;

            if (teclas.w) nave.vy -= aceleracion * factor;
            if (teclas.s) nave.vy += aceleracion * factor;
            if (teclas.a) nave.vx -= aceleracion * factor;
            if (teclas.d) nave.vx += aceleracion * factor;

            const dx = agujero.x - nave.x;
            const dy = agujero.y - nave.y;
            const distancia = Math.hypot(dx, dy) || 1;

            const fuerza = Math.min(
                0.24,
                1800 / (distancia * distancia + 12000)
            );

            nave.vx += (dx / distancia) * fuerza * factor;
            nave.vy += (dy / distancia) * fuerza * factor;

            nave.vx *= Math.pow(0.985, factor);
            nave.vy *= Math.pow(0.985, factor);

            const velocidad = Math.hypot(nave.vx, nave.vy);
            const velocidadMaxima = 4.8;

            if (velocidad > velocidadMaxima) {
                nave.vx = (nave.vx / velocidad) * velocidadMaxima;
                nave.vy = (nave.vy / velocidad) * velocidadMaxima;
            }

            nave.x += nave.vx * factor;
            nave.y += nave.vy * factor;

            if (velocidad > 0.1) {
                nave.angulo = Math.atan2(nave.vy, nave.vx);
            }

            asteroides.forEach(a => {
                a.x += a.vx * factor;
                a.y += a.vy * factor;

                if (a.x < 15 || a.x > W - 15) a.vx *= -1;
                if (a.y < 15 || a.y > H - 15) a.vy *= -1;

                const ax = nave.x - a.x;
                const ay = nave.y - a.y;
                const choque = Math.hypot(ax, ay);

                if (choque < nave.radio + a.radio) {
                    energia -= 0.7 * factor;

                    nave.vx += (ax / (choque || 1)) * 1.5;
                    nave.vy += (ay / (choque || 1)) * 1.5;
                }
            });

            if (distancia < 125) {
                energia -= (125 - distancia) * 0.003 * factor;
            }

            if (
                nave.x < 5 || nave.x > W - 5 ||
                nave.y < 5 || nave.y > H - 5
            ) {
                energia -= 0.3 * factor;

                nave.x = Math.max(5, Math.min(W - 5, nave.x));
                nave.y = Math.max(5, Math.min(H - 5, nave.y));

                nave.vx *= -0.5;
                nave.vy *= -0.5;
            }

            actualizarHUD();

            const distanciaPortal = Math.hypot(
                portal.x - nave.x,
                portal.y - nave.y
            );

            if (distanciaPortal < portal.radio + nave.radio) {
                mostrarResultado(true);
            } else if (distancia < agujero.radio + 12) {
                iniciarPlasma();
            } else if (energia <= 0) {
                mostrarResultado(false);
            }
        }

        // ==========================================
        // BUCLE DE ANIMACIÓN
        // ==========================================

        function bucle(tiempoActual) {
            if (!secreto.isConnected) return;

            const delta = ultimoTiempo
                ? Math.min((tiempoActual - ultimoTiempo) / 16.67, 2)
                : 1;

            ultimoTiempo = tiempoActual;

            if (jugando) actualizar(delta);
            if (cinematicaPlasma) actualizarPlasma(delta);

            dibujarEscena();

            if (jugando || cinematicaPlasma) {
                animacion = requestAnimationFrame(bucle);
            } else {
                animacion = null;
            }
        }

        // ==========================================
        // INICIAR Y REINICIAR
        // ==========================================

        function iniciarMision() {
            if (jugando || cinematicaPlasma) return;

            if (terminado) reiniciarMision();

            jugando = true;
            terminado = false;
            ultimoTiempo = 0;

            estado.textContent = "ESTADO: EN PELIGRO";
            mensaje.textContent =
                "¡ESCAPA! Usa W, A, S y D o los botones táctiles.";

            botonIniciar.textContent = "MISIÓN EN CURSO";
            resultado.style.display = "none";

            animacion = requestAnimationFrame(bucle);
        }

        function reiniciarMision() {
            if (animacion !== null) {
                cancelAnimationFrame(animacion);
                animacion = null;
            }

            jugando = false;
            cinematicaPlasma = false;
            terminado = false;

            nave.x = 90;
            nave.y = 215;
            nave.vx = 0;
            nave.vy = 0;
            nave.angulo = 0;

            energia = 100;
            tiempo = 0;
            puntos = 0;
            tiempoPlasma = 0;
            ultimoTiempo = 0;
            particulasPlasma = [];

            asteroides.forEach((a, i) => {
                a.x = posicionesAsteroides[i][0];
                a.y = posicionesAsteroides[i][1];
            });

            perderFoco();

            actualizarHUD();
            actualizarPuntuacion();

            estado.textContent = "ESTADO: PREPARADO";
            mensaje.textContent = "Pulsa INICIAR MISIÓN para comenzar.";
            botonIniciar.textContent = "🚀 INICIAR MISIÓN";
            resultado.style.display = "none";

            dibujarEscena();
        }

        // ==========================================
        // CONTROLES DE TECLADO
        // ==========================================

        function controlarTeclas(event) {
            const tecla = event.key.toLowerCase();

            if (!["w", "a", "s", "d"].includes(tecla)) return;

            if (
                event.target instanceof HTMLInputElement ||
                event.target instanceof HTMLTextAreaElement
            ) return;

            if (!secreto.isConnected || !jugando) return;

            event.preventDefault();
            teclas[tecla] = true;
        }

        function soltarTecla(event) {
            const tecla = event.key.toLowerCase();

            if (["w", "a", "s", "d"].includes(tecla)) {
                teclas[tecla] = false;
            }
        }

        function perderFoco() {
            Object.keys(teclas).forEach(k => {
                teclas[k] = false;
            });
        }

        document.addEventListener("keydown", controlarTeclas);
        document.addEventListener("keyup", soltarTecla);
        window.addEventListener("blur", perderFoco);

        botonIniciar.addEventListener("click", iniciarMision);
        botonReiniciar.addEventListener("click", reiniciarMision);

        const limpiarMovimiento = hacerMovible(panel, barraMover);

        actualizarHUD();
        actualizarPuntuacion();
        dibujarEscena();

        // ==========================================
        // LIMPIEZA AL CERRAR
        // ==========================================

        cerrarVentana(secreto, () => {
            jugando = false;
            cinematicaPlasma = false;
            perderFoco();

            if (animacion !== null) {
                cancelAnimationFrame(animacion);
            }

            document.removeEventListener("keydown", controlarTeclas);
            document.removeEventListener("keyup", soltarTecla);
            window.removeEventListener("blur", perderFoco);

            limpiarMovimiento();

            limpiarControlesTactiles.forEach(limpiar => limpiar());
        });
    }

});

