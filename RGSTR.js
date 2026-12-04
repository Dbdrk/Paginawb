document.addEventListener("DOMContentLoaded", () => {
    const formRegistro = document.querySelector("#form-registro");
    const mensajeRegistro = document.querySelector("#mensaje-registro");

    formRegistro.addEventListener("submit", (e) => {
        e.preventDefault();
        
        const nombre = document.querySelector("#reg-nombre").value.trim();
        const email = document.querySelector("#reg-email").value.trim();
        const pass = document.querySelector("#reg-pass").value.trim();
        const passConfirm = document.querySelector("#reg-pass-confirm").value.trim();

        if (nombre === "" || email === "") {
            mensajeRegistro.textContent = "Por favor, completa todos los campos.";
            mensajeRegistro.style.display = "block";
            return;
        }

        if (pass.length < 8) {
            mensajeRegistro.textContent = "La contraseña debe tener mínimo 8 caracteres.";
            mensajeRegistro.style.display = "block";
            return;
        }

        if (pass !== passConfirm) {
            mensajeRegistro.textContent = "Las contraseñas no coinciden.";
            mensajeRegistro.style.display = "block";
            return;
        }

        mensajeRegistro.style.display = "none";
        alert("¡Registro exitoso! Redirigiendo a Iniciar Sesión...");
        window.location.href = "INICIODESESION.html";
    });
});