
/* ==========================
   MENÚ DE NAVEGACIÓN
========================== */

const botonMenu = document.getElementById("menu-toggle");
const menu = document.getElementById("menu");


// Comprobar que existen los elementos
if (botonMenu && menu) {

    // Función para cerrar el menú
    function cerrarMenu() {

        menu.classList.remove("activo");

        botonMenu.innerHTML = "☰";
        botonMenu.setAttribute("aria-expanded", "false");
        botonMenu.setAttribute("aria-label", "Abrir menú");

    }


    // Abrir y cerrar el menú al pulsar el botón
    botonMenu.addEventListener("click", function() {

        menu.classList.toggle("activo");

        const abierto = menu.classList.contains("activo");

        botonMenu.setAttribute("aria-expanded", abierto);

        if (abierto) {

            botonMenu.innerHTML = "✕";
            botonMenu.setAttribute("aria-label", "Cerrar menú");

        } else {

            cerrarMenu();

        }

    });


    // Cerrar el menú al seleccionar una sección
    const enlacesMenu = menu.querySelectorAll("a");

    enlacesMenu.forEach(function(enlace) {

        enlace.addEventListener("click", function() {

            cerrarMenu();

        });

    });


    // Cerrar el menú al cambiar a formato ordenador
    window.addEventListener("resize", function() {

        if (window.innerWidth > 700) {

            cerrarMenu();

        }

    });

}
