
function iniciarSimuladorGravedad() {
    const escena = document.getElementById("gravity-scene");

    if (!escena) {
        console.warn("Simulador de gravedad: no se encontró gravity-scene.");
        return;
    }

    // Evita inicializar el simulador más de una vez.
    if (escena.dataset.inicializado === "true") return;
    escena.dataset.inicializado = "true";

    const selectorMundo = document.getElementById("gravity-world");
    const controlGravedad = document.getElementById("gravity-value");
    const selectorAccion = document.getElementById("gravity-action");

    const botonIniciar = document.getElementById("gravity-start");
    const botonPausa = document.getElementById("gravity-pause");
    const botonReiniciar = document.getElementById("gravity-reset");

    const astronauta = document.getElementById("gravity-astronaut");
    const planeta = document.getElementById("gravity-world-visual");
    const descripcion = document.getElementById("gravity-description");
    const numeroGravedad = document.getElementById("gravity-number");

    if (
        !selectorMundo || !controlGravedad || !selectorAccion ||
        !botonIniciar || !botonPausa || !botonReiniciar ||
        !astronauta || !planeta || !descripcion
    ) {
        console.warn("Simulador de gravedad: faltan elementos en el HTML.");
        delete escena.dataset.inicializado;
        return;
    }

    const mundos = {
        "1": {
            nombre: "Tierra",
            emoji: "🌍",
            gravedad: 1,
            color: "radial-gradient(circle at 35% 30%, #83baff, #3155a8 55%, #111b4a)",
            descripcion: "En la Tierra la gravedad es de aproximadamente 1 g."
        },
        "0.16": {
            nombre: "Luna",
            emoji: "🌕",
            gravedad: 0.16,
            color: "radial-gradient(circle at 35% 30%, #eeeeee, #858b9a 60%, #353b4c)",
            descripcion: "En la Luna la gravedad es aproximadamente una sexta parte de la terrestre."
        },
        "0.38": {
            nombre: "Marte",
            emoji: "🔴",
            gravedad: 0.38,
            color: "radial-gradient(circle at 35% 30%, #ffb078, #a9442b 60%, #461b26)",
            descripcion: "En Marte la gravedad es aproximadamente el 38 % de la terrestre."
        },
        "2.34": {
            nombre: "Júpiter",
            emoji: "🪐",
            gravedad: 2.34,
            color: "radial-gradient(circle at 35% 30%, #ffe0ae, #b77a48 60%, #503323)",
            descripcion: "Júpiter tiene una gravedad superficial mucho mayor que la terrestre."
        },
        "0": {
            nombre: "Microgravedad",
            emoji: "🚀",
            gravedad: 0,
            color: "radial-gradient(circle at 35% 30%, #c3d4ff, #6877a9 60%, #242c55)",
            descripcion: "En este modo no se aplica aceleración gravitatoria al astronauta."
        },
        "0.9": {
            nombre: "Venus",
            emoji: "🟠",
            gravedad: 0.9,
            color: "radial-gradient(circle at 35% 30%, #ffe0a0, #bd8250 60%, #57352b)",
            descripcion: "La gravedad de Venus es ligeramente inferior a la terrestre."
        },
        "-0.5": {
            nombre: "Antigravedad ficticia",
            emoji: "✨",
            gravedad: -0.5,
            color: "radial-gradient(circle at 35% 30%, #c7aaff, #704ac0 60%, #25134d)",
            descripcion: "Modo ficticio: la aceleración gravitatoria apunta hacia arriba."
        }
    };

    let gravedad = Number(controlGravedad.value);
    let posicionX = escena.clientWidth / 2;
    let posicionY = 34;
    let velocidadY = 0;

    let ejecutando = false;
    let pausado = false;
    let animacion = null;
    let tiempoAnterior = 0;
    let tiempoTranscurrido = 0;

    const MARGEN_TECHO = 55;
    const VELOCIDAD_SALTO = 300;

    function obtenerMundo() {
        return mundos[selectorMundo.value] || mundos["1"];
    }

    // Calcula la altura de la superficie del planeta.
    function obtenerAlturaSuelo() {
        const superficie = escena.clientHeight - planeta.offsetTop;
        return Math.max(34, superficie + 4);
    }

    function actualizarMundoVisual() {
        const mundo = obtenerMundo();

        planeta.textContent = mundo.emoji;
        planeta.style.background = mundo.color;
        planeta.style.fontSize = "72px";
        planeta.style.display = "flex";
        planeta.style.alignItems = "center";
        planeta.style.justifyContent = "center";
    }

    function actualizarDescripcion() {
        const mundo = obtenerMundo();
        gravedad = Number(controlGravedad.value);

        if (numeroGravedad) {
            numeroGravedad.textContent = `${gravedad.toFixed(2)} g`;
        }

        actualizarMundoVisual();

        if (!ejecutando) {
            descripcion.textContent =
                `${mundo.descripcion} Gravedad seleccionada: ${gravedad.toFixed(2)} g.`;
        }
    }

    function limitarPosicion() {
        const ancho = escena.clientWidth;
        const alto = escena.clientHeight;
        const suelo = obtenerAlturaSuelo();
        const techo = Math.max(suelo, alto - MARGEN_TECHO);

        posicionX = Math.max(22, Math.min(ancho - 22, posicionX));
        posicionY = Math.max(suelo, Math.min(techo, posicionY));
    }

    function colocarAstronauta() {
        limitarPosicion();

        astronauta.style.left = `${posicionX}px`;
        astronauta.style.bottom = `${posicionY}px`;
        astronauta.style.transform = "translateX(-50%)";
    }

    function actualizarBotones() {
        botonIniciar.disabled = ejecutando && !pausado;
        botonPausa.disabled = !ejecutando;
        botonPausa.textContent = pausado ? "▶ CONTINUAR" : "Ⅱ PAUSAR";
    }

    function detenerAnimacion() {
        if (animacion !== null) {
            cancelAnimationFrame(animacion);
            animacion = null;
        }
    }

    function reiniciarPosicion() {
        posicionX = escena.clientWidth / 2;
        posicionY = obtenerAlturaSuelo();
        velocidadY = 0;
        tiempoTranscurrido = 0;

        colocarAstronauta();
    }

    function iniciarSimulacion() {
        if (ejecutando && !pausado) return;

        if (!ejecutando) {
            reiniciarPosicion();

            if (selectorAccion.value === "jump") {
                velocidadY = VELOCIDAD_SALTO;
            }

            tiempoTranscurrido = 0;
        }

        ejecutando = true;
        pausado = false;
        tiempoAnterior = 0;

        actualizarBotones();

        descripcion.textContent =
            `Simulación activa en ${obtenerMundo().nombre}.`;

        detenerAnimacion();
        animacion = requestAnimationFrame(actualizarSimulacion);
    }

    function pausarSimulacion() {
        if (!ejecutando) return;

        pausado = !pausado;

        if (pausado) {
            detenerAnimacion();
            descripcion.textContent = "Simulación pausada.";
        } else {
            tiempoAnterior = 0;
            animacion = requestAnimationFrame(actualizarSimulacion);
            descripcion.textContent = "Simulación reanudada.";
        }

        actualizarBotones();
    }

    function reiniciarSimulacion() {
        detenerAnimacion();

        ejecutando = false;
        pausado = false;
        tiempoAnterior = 0;

        reiniciarPosicion();
        actualizarBotones();
        actualizarDescripcion();
    }

    function actualizarSimulacion(marcaTiempo) {
        if (!ejecutando || pausado) return;

        const delta = tiempoAnterior
            ? Math.min((marcaTiempo - tiempoAnterior) / 1000, 0.04)
            : 0.016;

        tiempoAnterior = marcaTiempo;
        tiempoTranscurrido += delta;

        gravedad = Number(controlGravedad.value);

        const accion = selectorAccion.value;
        const alto = escena.clientHeight;
        const ancho = escena.clientWidth;
        const suelo = obtenerAlturaSuelo();
        const techo = Math.max(suelo, alto - MARGEN_TECHO);

        if (accion === "orbit") {
            const centroX = ancho / 2;
            const centroY = Math.max(suelo + 30, alto * 0.55);
            const radio = Math.min(105, alto * 0.25, ancho * 0.3);

            const velocidadOrbita = 1.2 + Math.abs(gravedad) * 0.35;
            const angulo = tiempoTranscurrido * velocidadOrbita;

            posicionX = centroX + Math.cos(angulo) * radio;
            posicionY = centroY + Math.sin(angulo) * radio;

        } else if (accion === "float") {
            posicionX = ancho / 2;
            posicionY = Math.max(
                suelo + 20,
                Math.min(
                    techo,
                    alto * 0.45 + Math.sin(tiempoTranscurrido * 2) * 35
                )
            );

        } else {
            const aceleracion = gravedad * 180;

            velocidadY -= aceleracion * delta;
            posicionY += velocidadY * delta;

            if (posicionY <= suelo) {
                posicionY = suelo;

                if (velocidadY < 0) {
                    velocidadY = 0;
                }
            }

            if (posicionY >= techo) {
                posicionY = techo;

                if (velocidadY > 0) {
                    velocidadY = 0;
                }
            }

            posicionX = ancho / 2;
        }

        colocarAstronauta();
        animacion = requestAnimationFrame(actualizarSimulacion);
    }

    // Cambiar de mundo no detiene ni reinicia la simulación.
    selectorMundo.addEventListener("change", () => {
        const mundo = obtenerMundo();

        controlGravedad.value = mundo.gravedad;
        gravedad = mundo.gravedad;

        actualizarDescripcion();

        // Mantiene al astronauta dentro de los límites del nuevo mundo.
        colocarAstronauta();

        if (ejecutando) {
            descripcion.textContent =
                `Gravedad cambiada a ${mundo.nombre}. La simulación continúa.`;
        }
    });

    controlGravedad.addEventListener("input", () => {
        actualizarDescripcion();

        if (ejecutando) {
            descripcion.textContent =
                `Gravedad actual: ${Number(controlGravedad.value).toFixed(2)} g.`;
        }
    });

    selectorAccion.addEventListener("change", () => {
        reiniciarSimulacion();

        const acciones = {
            jump: "El astronauta realizará un salto vertical.",
            float: "El astronauta experimentará un movimiento flotante.",
            orbit: "El astronauta realizará una trayectoria orbital."
        };

        descripcion.textContent =
            acciones[selectorAccion.value] || "Acción seleccionada.";
    });

    botonIniciar.addEventListener("click", iniciarSimulacion);
    botonPausa.addEventListener("click", pausarSimulacion);
    botonReiniciar.addEventListener("click", reiniciarSimulacion);

    window.addEventListener("resize", () => {
        colocarAstronauta();
    });

    actualizarDescripcion();
    reiniciarPosicion();
    actualizarBotones();
}

// Inicialización automática del simulador.
if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciarSimuladorGravedad);
} else {
    iniciarSimuladorGravedad();
}
