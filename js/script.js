/* ==========================
   MENÚ DE NAVEGACIÓN
========================== */
document.documentElement.classList.add("js");

const botonMenu = document.getElementById("menu-toggle");
const menu = document.getElementById("menu");

function cerrarMenu() {
    menu.classList.remove("activo");
    botonMenu.innerHTML = "☰";
    botonMenu.setAttribute("aria-expanded", "false");
    botonMenu.setAttribute("aria-label", "Abrir menú");
}

if (botonMenu && menu) {
    botonMenu.addEventListener("click", function () {
        const abierto = menu.classList.toggle("activo");
        botonMenu.setAttribute("aria-expanded", abierto);
        if (abierto) {
            botonMenu.innerHTML = "✕";
            botonMenu.setAttribute("aria-label", "Cerrar menú");
        } else {
            cerrarMenu();
        }
    });
    menu.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", cerrarMenu); });
    window.addEventListener("resize", function () { if (window.innerWidth > 860) cerrarMenu(); });
}


/* ==========================
   TEMA CLARO / OSCURO
========================== */
const botonTema = document.getElementById("tema-toggle");
if (botonTema) {
    botonTema.addEventListener("click", function () {
        const raiz = document.documentElement;
        const nuevo = raiz.dataset.theme === "light" ? "dark" : "light";
        raiz.dataset.theme = nuevo;
        try { localStorage.setItem("tema", nuevo); } catch (e) {}
        document.querySelector('meta[name="theme-color"]').content = nuevo === "light" ? "#f6f5f0" : "#09090b";
    });
}


/* ==========================
   SCROLL: BARRA, CABECERA Y SECCIÓN ACTIVA
========================== */
const cabecera = document.getElementById("cabecera");
const progreso = document.getElementById("progreso");

function alHacerScroll() {
    const y = window.scrollY;
    const total = document.documentElement.scrollHeight - window.innerHeight;
    progreso.style.width = (total > 0 ? (y / total) * 100 : 0) + "%";
    cabecera.classList.toggle("scroll", y > 30);
}
window.addEventListener("scroll", alHacerScroll, { passive: true });
alHacerScroll();

const enlaces = document.querySelectorAll("nav a:not(.nav-cta)");
const secciones = document.querySelectorAll("main section[id]");
const observadorSeccion = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (e) {
        if (e.isIntersecting) {
            enlaces.forEach(function (a) {
                a.classList.toggle("actual", a.getAttribute("href") === "#" + e.target.id);
            });
        }
    });
}, { rootMargin: "-45% 0px -50% 0px" });
secciones.forEach(function (s) { observadorSeccion.observe(s); });


/* ==========================
   APARICIÓN SUAVE DE ELEMENTOS
========================== */
const elementos = document.querySelectorAll(".reveal");
elementos.forEach(function (el) {
    const hermanos = Array.prototype.slice.call(el.parentElement.children).filter(function (h) { return h.classList.contains("reveal"); });
    el.style.setProperty("--d", (hermanos.indexOf(el) * 0.09) + "s");
});
const observadorReveal = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (e) {
        if (e.isIntersecting) {
            e.target.classList.add("visible");
            observadorReveal.unobserve(e.target);
        }
    });
}, { threshold: 0.12 });
elementos.forEach(function (el) { observadorReveal.observe(el); });


/* ==========================
   BRILLO QUE SIGUE AL CURSOR
========================== */
document.querySelectorAll(".tarjeta-servicio, .grupo-habilidad, .paso-proceso").forEach(function (t) {
    t.addEventListener("pointermove", function (e) {
        const r = t.getBoundingClientRect();
        t.style.setProperty("--x", (e.clientX - r.left) + "px");
        t.style.setProperty("--y", (e.clientY - r.top) + "px");
    });
});


/* ==========================
   FORMULARIO (envío sin salir de la página)
========================== */
const form = document.getElementById("form-contacto");
const estado = document.getElementById("estado-form");

if (form && window.fetch) {
    form.addEventListener("submit", async function (e) {
        e.preventDefault();
        const boton = form.querySelector("button[type=submit]");
        boton.disabled = true;
        estado.className = "aviso-formulario";
        estado.textContent = "Enviando…";
        try {
            const r = await fetch(form.action, {
                method: "POST",
                body: new FormData(form),
                headers: { Accept: "application/json" }
            });
            if (!r.ok) throw new Error();
            form.reset();
            estado.classList.add("ok");
            estado.textContent = "¡Mensaje enviado! Te responderé lo antes posible.";
        } catch (err) {
            estado.classList.add("error");
            estado.textContent = "No se pudo enviar. Inténtalo de nuevo en unos minutos.";
        }
        boton.disabled = false;
    });
}
