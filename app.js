// --- CONTROL GLOBAL DE MODO CLARO / OSCURO (CON PERSISTENCIA) ---
document.addEventListener("DOMContentLoaded", () => {
    // Al cargar la página, comprueba si el usuario ya tenía un tema preferido guardado
    const temaGuardado = localStorage.getItem("tema-nexus") || "dark";
    document.documentElement.setAttribute("data-theme", temaGuardado);
    actualizarTextoBoton(temaGuardado);

    const btnToggle = document.getElementById("btn-theme-toggle");
    if (btnToggle) {
        btnToggle.addEventListener("click", () => {
            const temaActual = document.documentElement.getAttribute("data-theme");
            const nuevoTema = temaActual === "dark" ? "light" : "dark";
            
            // Aplica el tema en la pantalla actual y lo guarda en el disco duro del navegador
            document.documentElement.setAttribute("data-theme", nuevoTema);
            localStorage.setItem("tema-nexus", nuevoTema);
            actualizarTextoBoton(nuevoTema);
        });
    }

    // ✨ SIMULACIÓN AVANZADA: Captura y muestra los datos de la partida recién creada
    if (window.location.pathname.includes("sala-espera.html") && document.referrer.includes("nueva-partida.html")) {
        const tituloSala = document.querySelector("h1");
        
        // Recuperamos el juego y el título que el usuario guardó en el formulario
        const juegoCreado = localStorage.getItem("nexus-juego-actual") || "Partida";
        const tituloCreado = localStorage.getItem("nexus-titulo-actual") || "Sala de Espera Activa";

        // Reemplazamos el título principal dinámicamente con estética de Anfitrión
        if (tituloSala) {
            tituloSala.innerHTML = `Sala Activa: ${juegoCreado} <br><span style="font-size: 1.2rem; color: var(--texto-secundario); font-weight: normal;">"${tituloCreado}" (Anfitrión)</span>`;
        }
    }
});

function actualizarTextoBoton(tema) {
    const btnToggle = document.getElementById("btn-theme-toggle");
    if (btnToggle) {
        btnToggle.textContent = tema === "dark" ? "☀️ Modo Claro" : "🌙 Modo Oscuro";
    }
}

// --- VALIDACIONES DE FORMULARIOS ACCESIBLES ---
const formLogin = document.getElementById("form-login");
if (formLogin) {
    formLogin.addEventListener("submit", (e) => {
        let esValido = true;
        const user = document.getElementById("username");
        const errorUser = document.getElementById("error-username");

        if (user && user.value.trim() === "") {
            esValido = false;
            user.setAttribute("aria-invalid", "true");
            if (errorUser) errorUser.textContent = "Error: El usuario no puede quedar vacío.";
        } else if (user) {
            user.setAttribute("aria-invalid", "false");
            if (errorUser) errorUser.textContent = "";
        }

        if (!esValido) e.preventDefault();
    });
}

// --- INTERACCIÓN DINÁMICA DE CHAT EN VIVO ---
const formChat = document.getElementById("form-chat");
if (formChat) {
    formChat.addEventListener("submit", (e) => {
        e.preventDefault();
        const input = document.getElementById("chat-message");
        const chatBox = document.getElementById("chat-box");

        if (input && chatBox && input.value.trim() !== "") {
            const nuevoMensaje = document.createElement("p");
            // Inserta el mensaje simulando la interacción de la escuadra
            nuevoMensaje.innerHTML = `<strong style="color:var(--accent-neon);">Tú:</strong> ${input.value}`;
            chatBox.appendChild(nuevoMensaje);
            
            // Limpia el input del chat y hace scroll automático al último mensaje
            input.value = "";
            chatBox.scrollTop = chatBox.scrollHeight;
        }
    });
}

// --- VALIDACIÓN DE PUBLICACIÓN DE PARTIDA ---
const formPartida = document.getElementById("form-partida");
if (formPartida) {
    formPartida.addEventListener("submit", (e) => {
        let esValido = true;
        const titulo = document.getElementById("titulo-sala");
        const juego = document.getElementById("select-juego");
        const errorTitulo = document.getElementById("error-titulo");

        // Validar título vacío
        if (titulo && titulo.value.trim() === "") {
            esValido = false;
            titulo.setAttribute("aria-invalid", "true");
            if (errorTitulo) errorTitulo.textContent = "Error: El título descriptivo no puede quedar vacío.";
        } else if (titulo) {
            titulo.setAttribute("aria-invalid", "false");
            if (errorTitulo) errorTitulo.textContent = "";
        }

        // Si es válido, guardamos los datos y mostramos el modal estilizado
        if (esValido) {
            e.preventDefault();
            const juegoTexto = juego ? juego.options[juego.selectedIndex].text : "la sala";
            
            // Guardamos las variables en el navegador para cargarlas en la sala-espera
            localStorage.setItem("nexus-juego-actual", juegoTexto);
            localStorage.setItem("nexus-titulo-actual", titulo.value.trim());

            // 🌟 CONTROL DEL MODAL PERSONALIZADO 🌟
            const modal = document.getElementById("modal-exito");
            const modalMsg = document.getElementById("modal-mensaje");
            const btnAceptar = document.getElementById("btn-modal-aceptar");

            if (modal && modalMsg && btnAceptar) {
                // Inyectamos el texto personalizado
                modalMsg.textContent = `¡Partida publicada con éxito para ${juegoTexto}!`;
                // Mostramos el modal centrado en pantalla
                modal.style.display = "flex";

                // 🔥 CONTROL DE FOCO ACCESIBLE: Mueve el selector del teclado al botón del modal de forma inmediata
                setTimeout(() => {
                    btnAceptar.focus();
                }, 50);

                // Al darle clic (o pulsar Enter tras recibir el foco), se redirige directo a la sala
                btnAceptar.addEventListener("click", () => {
                    window.location.href = "sala-espera.html";
                });
            }
        } else {
            e.preventDefault();
        }
    });
}