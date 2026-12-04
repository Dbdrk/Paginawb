document.addEventListener("DOMContentLoaded", () => {
    const formLogin = document.querySelector("#form-login");
    const mensajeLogin = document.querySelector("#mensaje-login");

    formLogin.addEventListener("submit", (e) => {
        e.preventDefault();
        
        const email = document.querySelector("#login-email").value.trim();
        const pass = document.querySelector("#login-pass").value.trim();

        if (pass.length < 8) {
            mensajeLogin.textContent = "La contraseña debe tener al menos 8 caracteres.";
            mensajeLogin.style.display = "block";
            return;
        }

        mensajeLogin.style.display = "none";

        const nombreUsuario = email.split('@')[0];
        
        const datosUsuario = {
            nombre: nombreUsuario,
            correo: email
        };

        localStorage.setItem('usuarioSesion', JSON.stringify(datosUsuario));
        // ------------------------------------------------

        alert("¡Inicio de sesión exitoso!");
        window.location.href = "index.html";
    });
});