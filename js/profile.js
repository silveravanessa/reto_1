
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


function iniciarPerfil() {

    const parametros = new URLSearchParams(window.location.search);
    const ci = parametros.get("ci");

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

        document.querySelector(".logo-link").href =
            "index.html?lang=" + idioma;

        const formulario = document.querySelector(".search-form");
        const campo = formulario.querySelector("input");

        campo.placeholder = config.name + "...";
        formulario.querySelector("button").textContent = config.search;

        const botonMenu = document.querySelector(".menu-icon");
        const header = document.querySelector("header");
        const botonPerfil = document.querySelector(".profile-button");

        botonPerfil.querySelector(".profile-button-text").textContent =
            config.profile;

        botonPerfil.href = ci ?
            "profile.html?ci=" + ci + "&lang=" + idioma :
            "index.html?lang=" + idioma;

        botonMenu.addEventListener("click", function() {

            const abierto = header.classList.toggle("menu-open");

            botonMenu.setAttribute("aria-expanded", abierto);
            botonMenu.setAttribute(
                "aria-label",
                abierto ? "Cerrar menú" : "Abrir menú"
            );

        });

        formulario.addEventListener("submit", function(event) {

            event.preventDefault();

            const texto = campo.value.trim();
            const busqueda = new URLSearchParams();

            if (texto) {
                busqueda.set("query", texto);
            }

            busqueda.set("lang", idioma);

            window.location.href = "index.html?" + busqueda.toString();

        });

        document.querySelector("footer").textContent = config.copyRight;

        if (!ci) {
            document.querySelector(".profile-info").textContent =
                "No se indicó una cédula en la dirección.";
            return;
        }

        const archivo = document.createElement("script");
        archivo.src = ci + "/profile.json";

        archivo.onload = function() {
            mostrarPerfil(profile);
        };

        archivo.onerror = function() {
            document.querySelector(".profile-info").textContent =
                "No se encontró el perfil solicitado.";
        };

        document.head.appendChild(archivo);

    });
}


function mostrarPerfil(datos) {

    document.title = datos.name;

    const imagen = document.querySelector(".profile-image");
    const informacion = document.querySelector(".profile-info");

    const picture = document.createElement("picture");

    const source = document.createElement("source");
    source.media = "(max-width: 768px)";
    source.srcset = datos.ci + "/" +
        datos.ci + "Small" + datos.image_ext;

    const img = document.createElement("img");
    img.src = datos.ci + "/" +
        datos.ci + "Big" + datos.image_ext;
    img.alt = datos.name;

    picture.appendChild(source);
    picture.appendChild(img);
    imagen.appendChild(picture);

    const nombre = document.createElement("h1");
    nombre.textContent = datos.name;
    informacion.appendChild(nombre);

    const descripcion = document.createElement("p");
    descripcion.className = "description";
    descripcion.textContent = datos.description;
    informacion.appendChild(descripcion);

    agregarDato(informacion, config.color, datos.color);

    const textoLibro = datos.book.length === 1 ?
        config.book[0] : config.book[1];

    agregarDato(informacion, textoLibro, datos.book.join(", "));

    const textoMusica = datos.music.length === 1 ?
        config.music[0] : config.music[1];

    agregarDato(informacion, textoMusica, datos.music.join(", "));

    const textoVideojuego = datos.video_game.length === 1 ?
        config.video_game[0] : config.video_game[1];

    agregarDato(informacion, textoVideojuego, datos.video_game.join(", "));

    agregarDato(informacion, config.language, datos.language.join(", "));

    const correo = document.createElement("p");
    const partes = config.email.split("[email]");

    correo.appendChild(document.createTextNode(partes[0]));

    const enlace = document.createElement("a");
    enlace.href = "mailto:" + datos.email;
    enlace.textContent = datos.email;

    correo.appendChild(enlace);

    if (partes[1]) {
        correo.appendChild(document.createTextNode(partes[1]));
    }

    informacion.appendChild(correo);
}


function agregarDato(contenedor, etiqueta, valor) {

    const parrafo = document.createElement("p");
    parrafo.textContent = etiqueta + ": " + valor;

    contenedor.appendChild(parrafo);
}


document.addEventListener("DOMContentLoaded", iniciarPerfil);
