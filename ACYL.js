document.addEventListener("DOMContentLoaded", () => {

    // --- 1. CARRUSEL DE PROMOCIONES ---
    const slides = [
        { texto: "Envíos Gratis en Durango" },
        { texto: "Calidad 100% Garantizada en Lubricantes" },
        { texto: "Precios Especiales a Talleres" }
    ];

    let indiceActual = 0;
    const slideTexto = document.querySelector("#slide-texto");
    const btnAnterior = document.querySelector("#btn-anterior");
    const btnSiguiente = document.querySelector("#btn-siguiente");
    const contenedorPuntos = document.querySelector("#carrusel-puntos");

    if (slideTexto && btnAnterior && btnSiguiente && contenedorPuntos) {
        slides.forEach((_, index) => {
            const punto = document.createElement("div");
            punto.classList.add("punto");
            if (index === 0) punto.classList.add("activo");

            punto.addEventListener("click", () => {
                indiceActual = index;
                actualizarCarrusel();
            });

            contenedorPuntos.appendChild(punto);
        });

        const puntos = document.querySelectorAll(".punto");

        function actualizarCarrusel() {
            slideTexto.style.animation = "none";
            slideTexto.offsetHeight;
            slideTexto.style.animation = "fadeInScale 0.3s ease-in-out";
            
            slideTexto.textContent = slides[indiceActual].texto;

            puntos.forEach((punto, index) => {
                if (index === indiceActual) {
                    punto.classList.add("activo");
                } else {
                    punto.classList.remove("activo");
                }
            });
        }

        btnSiguiente.addEventListener("click", () => {
            indiceActual = (indiceActual + 1) % slides.length;
            actualizarCarrusel();
        });

        btnAnterior.addEventListener("click", () => {
            indiceActual = (indiceActual - 1 + slides.length) % slides.length;
            actualizarCarrusel();
        });
    }

    // --- 2. LOGICA DEL CARRITO DE COMPRAS ---
    let carrito = [];

    const btnAbrirCarrito = document.querySelector("#btn-abrir-carrito");
    const btnCerrarCarrito = document.querySelector("#btn-cerrar-carrito");
    const modalCarrito = document.querySelector("#modal-carrito");
    const itemsCarritoContenedor = document.querySelector("#items-carrito");
    const totalPrecioElem = document.querySelector("#total-precio");
    const contadorCarritoElem = document.querySelector("#contador-carrito");
    const btnPagar = document.querySelector("#btn-pagar");

    if (btnAbrirCarrito && modalCarrito) {
        btnAbrirCarrito.addEventListener("click", (e) => {
            e.preventDefault();
            modalCarrito.classList.add("mostrar");
        });

        btnCerrarCarrito.addEventListener("click", () => {
            modalCarrito.classList.remove("mostrar");
        });

        modalCarrito.addEventListener("click", (e) => {
            if (e.target === modalCarrito) {
                modalCarrito.classList.remove("mostrar");
            }
        });
    }

    const botonesAgregar = document.querySelectorAll(".btn-agregar");
    botonesAgregar.forEach((boton) => {
        boton.addEventListener("click", (e) => {
            const id = e.target.getAttribute("data-id");
            const nombre = e.target.getAttribute("data-nombre");
            const precio = parseFloat(e.target.getAttribute("data-precio"));

            const existe = carrito.find(item => item.id === id);

            if (existe) {
                existe.cantidad += 1;
            } else {
                carrito.push({ id, nombre, precio, cantidad: 1 });
            }

            actualizarCarritoUI();
            mostrarNotificacion(`¡${nombre} agregado al carrito!`);
        });
    });

    function actualizarCarritoUI() {
        itemsCarritoContenedor.innerHTML = "";

        if (carrito.length === 0) {
            itemsCarritoContenedor.innerHTML = '<p class="carrito-vacio">El carrito está vacío.</p>';
            totalPrecioElem.textContent = "$0.00 MXN";
            contadorCarritoElem.textContent = "0";
            return;
        }

        let total = 0;
        let cantidadTotal = 0;

        carrito.forEach((prod) => {
            total += prod.precio * prod.cantidad;
            cantidadTotal += prod.cantidad;

            const div = document.createElement("div");
            div.classList.add("item-carrito");
            div.innerHTML = `
                <div class="info-item">
                    <h5>${prod.nombre}</h5>
                    <p>$${prod.precio} x ${prod.cantidad} = $${prod.precio * prod.cantidad}</p>
                </div>
                <div class="controles-item">
                    <button class="btn-restar" data-id="${prod.id}">-</button>
                    <span>${prod.cantidad}</span>
                    <button class="btn-sumar" data-id="${prod.id}">+</button>
                    <button class="btn-eliminar" data-id="${prod.id}">&times;</button>
                </div>
            `;
            itemsCarritoContenedor.appendChild(div);
        });

        totalPrecioElem.textContent = `$${total.toFixed(2)} MXN`;
        contadorCarritoElem.textContent = cantidadTotal;

        document.querySelectorAll(".btn-sumar").forEach(btn => {
            btn.addEventListener("click", (e) => {
                const id = e.target.getAttribute("data-id");
                const item = carrito.find(p => p.id === id);
                if (item) item.cantidad++;
                actualizarCarritoUI();
            });
        });

        document.querySelectorAll(".btn-restar").forEach(btn => {
            btn.addEventListener("click", (e) => {
                const id = e.target.getAttribute("data-id");
                const item = carrito.find(p => p.id === id);
                if (item) {
                    item.cantidad--;
                    if (item.cantidad <= 0) {
                        carrito = carrito.filter(p => p.id !== id);
                    }
                }
                actualizarCarritoUI();
            });
        });

        document.querySelectorAll(".btn-eliminar").forEach(btn => {
            btn.addEventListener("click", (e) => {
                const id = e.target.getAttribute("data-id");
                carrito = carrito.filter(p => p.id !== id);
                actualizarCarritoUI();
            });
        });
    }

    if (btnPagar) {
        btnPagar.addEventListener("click", () => {
            if (carrito.length === 0) {
                mostrarNotificacion("Tu carrito está vacío.");
                return;
            }

            let mensaje = "Hola, me gustaría pedir los siguientes productos de GyC:%0A%0A";
            let total = 0;

            carrito.forEach(prod => {
                mensaje += `- ${prod.nombre} (x${prod.cantidad}): $${prod.precio * prod.cantidad} MXN%0A`;
                total += prod.precio * prod.cantidad;
                // Guardar cada producto del carrito en el historial
                guardarEnHistorial(prod.nombre, prod.precio * prod.cantidad);
            });

            mensaje += `%0ATotal a pagar: $${total.toFixed(2)} MXN`;

            window.open(`https://wa.me/526181179495?text=${mensaje}`, "_blank");
        });
    }

    // --- 3. BUSCADOR Y FAQ ---
    const inputBuscar = document.querySelector("#input-buscar");
    const formBuscador = document.querySelector("#form-buscador");
    const productosCards = document.querySelectorAll(".producto-card");

    if (inputBuscar) {
        inputBuscar.addEventListener("input", (e) => {
            const termino = e.target.value.toLowerCase().trim();

            productosCards.forEach(card => {
                const nombreProducto = card.getAttribute("data-nombre");
                if (nombreProducto && nombreProducto.includes(termino)) {
                    card.style.display = "flex";
                } else {
                    card.style.display = "none";
                }
            });
        });

        if (formBuscador) {
            formBuscador.addEventListener("submit", (e) => {
                e.preventDefault();
            });
        }
    }

    const faqPreguntas = document.querySelectorAll(".faq-pregunta");
    faqPreguntas.forEach(btn => {
        btn.addEventListener("click", () => {
            const faqItem = btn.parentElement;
            faqItem.classList.toggle("activo");
        });
    });

    // --- 4. TRANSICIONES Y CATEGORÍAS ---
    const pantallaTransicion = document.querySelector("#pantalla-transicion");
    const textoTransicion = document.querySelector("#texto-transicion");
    const linksCategorias = document.querySelectorAll("#menu-categorias a");
    const btnRegresarInicio = document.querySelector("#btn-regresar-inicio");
    const contenedorRegresar = document.querySelector("#contenedor-regresar");
    const seccionCarrusel = document.querySelector("#seccion-carrusel");
    const tituloCatalogo = document.querySelector("#titulo-catalogo");

    function ejecutarTransicion(mensaje, callbackAccion) {
        if (!pantallaTransicion) {
            callbackAccion();
            return;
        }

        textoTransicion.textContent = mensaje;
        pantallaTransicion.classList.add("activa");

        setTimeout(() => {
            callbackAccion();
            pantallaTransicion.classList.remove("activa");
        }, 800);
    }

    linksCategorias.forEach(link => {
        link.addEventListener("click", (e) => {
            const categoria = link.getAttribute("data-categoria");
            if (!categoria) return; // Si es el botón de Agendar Cita, lo ignora
            e.preventDefault();
            const nombreCategoria = link.textContent;

            ejecutarTransicion(`Cargando ${nombreCategoria}...`, () => {
                productosCards.forEach(card => {
                    const catCard = card.getAttribute("data-categoria");
                    if (catCard === categoria) {
                        card.style.display = "flex";
                    } else {
                        card.style.display = "none";
                    }
                });

                if (seccionCarrusel) seccionCarrusel.style.display = "none";
                if (contenedorRegresar) contenedorRegresar.style.display = "block";
                if (tituloCatalogo) tituloCatalogo.textContent = `Categoría: ${nombreCategoria}`;

                window.scrollTo({ top: 0, behavior: "smooth" });
            });
        });
    });

    if (btnRegresarInicio) {
        btnRegresarInicio.addEventListener("click", () => {
            ejecutarTransicion("Regresando a todos los productos...", () => {
                productosCards.forEach(card => {
                    card.style.display = "flex";
                });

                if (seccionCarrusel) seccionCarrusel.style.display = "block";
                if (contenedorRegresar) contenedorRegresar.style.display = "none";
                if (tituloCatalogo) tituloCatalogo.textContent = "Nuestros Productos";

                if (inputBuscar) inputBuscar.value = "";

                window.scrollTo({ top: 0, behavior: "smooth" });
            });
        });
    }

    // --- 5. COMPRAS DIRECTAS POR WHATSAPP ---
    document.querySelectorAll(".btn-comprar-directo").forEach(btn => {
        btn.addEventListener("click", (e) => {
            const nombre = e.target.getAttribute("data-nombre");
            const precio = e.target.getAttribute("data-precio");

            guardarEnHistorial(nombre, precio);
            mostrarNotificacion(`¡Agregado a tu historial de compras!`);

            const mensaje = `Hola, me interesa comprar directamente el siguiente producto:%0A%0A- ${nombre}: $${precio} MXN`;
            window.open(`https://wa.me/526181179495?text=${mensaje}`, "_blank");
        });
    });

    // --- 6. GESTIÓN DE SESIÓN DE USUARIO Y MODAL PERFIL ---
    const sesionGuardada = localStorage.getItem("usuarioSesion");
    const enlaceLogin = document.querySelector('header a[href*="INICIODESESION"]');

    const modalPerfil = document.getElementById("modal-perfil");
    const btnCerrarPerfil = document.getElementById("btn-cerrar-perfil");
    const btnCerrarSesionPerfil = document.getElementById("btn-cerrar-sesion-perfil");
    const perfilNombre = document.getElementById("perfil-nombre");
    const perfilCorreo = document.getElementById("perfil-correo");
    const listaHistorial = document.getElementById("lista-compras-historial");

    if (sesionGuardada && enlaceLogin) {
        const usuario = JSON.parse(sesionGuardada);
        enlaceLogin.textContent = `Mi Cuenta (${usuario.nombre}) 👤`;
        enlaceLogin.href = "#";

        enlaceLogin.addEventListener("click", (e) => {
            e.preventDefault();
            abrirPerfil(usuario);
        });
    }

    function abrirPerfil(usuario) {
        if (!modalPerfil) return;
        perfilNombre.textContent = usuario.nombre;
        perfilCorreo.textContent = usuario.correo || "No registrado";
        actualizarVistaHistorial();
        modalPerfil.classList.add("mostrar");
    }

    if (btnCerrarPerfil && modalPerfil) {
        btnCerrarPerfil.addEventListener("click", () => {
            modalPerfil.classList.remove("mostrar");
        });

        modalPerfil.addEventListener("click", (e) => {
            if (e.target === modalPerfil) {
                modalPerfil.classList.remove("mostrar");
            }
        });
    }

    if (btnCerrarSesionPerfil) {
        btnCerrarSesionPerfil.addEventListener("click", () => {
            localStorage.removeItem("usuarioSesion");
            mostrarNotificacion("Has cerrado sesión.");
            setTimeout(() => {
                window.location.reload();
            }, 800);
        });
    }

    function actualizarVistaHistorial() {
        if (!listaHistorial) return;
        const historial = JSON.parse(localStorage.getItem("historialCompras")) || [];
        listaHistorial.innerHTML = "";

        if (historial.length === 0) {
            listaHistorial.innerHTML = `<p class="sin-compras">Aún no has realizado ninguna compra.</p>`;
            return;
        }

        historial.forEach((item) => {
            const div = document.createElement("div");
            div.className = "item-historial";
            div.innerHTML = `
                <div class="item-historial-info">
                    <h5>${item.nombre}</h5>
                    <span>${item.fecha}</span>
                </div>
                <div class="item-historial-precio">$${item.precio} MXN</div>
            `;
            listaHistorial.appendChild(div);
        });
    }

    function guardarEnHistorial(nombreProd, precioProd) {
        const historial = JSON.parse(localStorage.getItem("historialCompras")) || [];
        const nuevaCompra = {
            nombre: nombreProd,
            precio: precioProd,
            fecha: new Date().toLocaleDateString() + " " + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };

        historial.unshift(nuevaCompra);
        localStorage.setItem("historialCompras", JSON.stringify(historial));
    }

});

// --- FUNCION GLOBAL DE NOTIFICACIONES TOAST ---
function mostrarNotificacion(mensaje) {
    let contenedor = document.getElementById("contenedor-toast");
    if (!contenedor) {
        contenedor = document.createElement("div");
        contenedor.id = "contenedor-toast";
        contenedor.className = "contenedor-toast";
        document.body.appendChild(contenedor);
    }

    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = mensaje;
    contenedor.appendChild(toast);

    setTimeout(() => {
        toast.remove();
    }, 3200);
}

