
function cargarConfiguracion(idioma, funcion) {

    const archivo = document.createElement("script");
    archivo.src = "conf/config" + idioma + ".json";

    archivo.onload = funcion;

    archivo.onerror = function() {
        if (idioma !== "ES") {
            cargarConfiguracion("ES", funcion);
        }
    };

    document.head.appendChild(archivo);
}


function iniciarPagina() {

    const parametros = new URLSearchParams(window.location.search);
    let idioma = (parametros.get("lang") || "ES").toUpperCase();

    if (!["ES", "EN", "PT"].includes(idioma)) {
        idioma = "ES";
    }

    document.documentElement.lang = idioma.toLowerCase();

    cargarConfiguracion(idioma, function() {

        const logo = document.querySelector(".logo");

        logo.innerHTML = config.site[0] +
            "<span>" + config.site[1] + "</span>" +
            config.site[2];

        document.title = config.site.join("") + " " + config.semester;

        document.getElementById("semester-title").textContent =
            config.semester;

        const formulario = document.querySelector(".search-form");
        const campo = formulario.querySelector("input");

        campo.placeholder = config.name + "...";
        formulario.querySelector("button").textContent = config.search;

        document.querySelector("footer").textContent = config.copyRight;

        const lista = document.getElementById("students-list");

        function mostrarPerfiles(datos, texto) {

            lista.innerHTML = "";

            if (datos.length === 0) {

                const mensaje = document.createElement("p");
                mensaje.className = "no-results";
                mensaje.textContent = config.noProfiles + " " + texto;

                lista.appendChild(mensaje);
                return;
            }

            datos.forEach(function(perfil) {

                const enlace = document.createElement("a");
                enlace.className = "student-link";

                const direccion = "profile.html?ci=" +
                    perfil.ci + "&lang=" + idioma;

                enlace.href = direccion;

                const tarjeta = document.createElement("div");
                tarjeta.className = "student-card";

                const picture = document.createElement("picture");

                const source = document.createElement("source");
                source.media = "(max-width: 768px)";
                source.srcset = perfil.ci + "/" +
                    perfil.ci + "Small" + perfil.image_ext;

                const imagen = document.createElement("img");
                imagen.src = perfil.ci + "/" +
                    perfil.ci + "Big" + perfil.image_ext;
                imagen.alt = perfil.name;

                picture.appendChild(source);
                picture.appendChild(imagen);

                const nombre = document.createElement("div");
                nombre.className = "student-name";
                nombre.textContent = perfil.name;

                const barra = document.createElement("div");
                barra.className = "card-footer";

                tarjeta.appendChild(picture);
                tarjeta.appendChild(nombre);
                tarjeta.appendChild(barra);

                enlace.appendChild(tarjeta);
                lista.appendChild(enlace);

            });
        }

        function buscarPerfiles() {

            const texto = campo.value.trim().toLowerCase();

            const resultado = profiles.filter(function(perfil) {
                return perfil.name.toLowerCase().includes(texto);
            });

            mostrarPerfiles(resultado, campo.value.trim());
        }

        const busquedaInicial = parametros.get("query") || "";
        campo.value = busquedaInicial;

        campo.addEventListener("input", buscarPerfiles);

        formulario.addEventListener("submit", function(event) {
            event.preventDefault();
            buscarPerfiles();
        });

        buscarPerfiles();

    });
}

document.addEventListener("DOMContentLoaded", iniciarPagina);
