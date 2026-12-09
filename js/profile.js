
function iniciarPerfil() {

    const logo = document.querySelector(".logo");

    logo.innerHTML = config.site[0] +
        "<span>" + config.site[1] + "</span>" +
        config.site[2];

    document.querySelector(".search-form input").placeholder =
        config.name + "...";

    document.querySelector(".search-form button").textContent =
        config.search;

    document.querySelector("footer").textContent =
        config.copyRight;

    const parametros = new URLSearchParams(window.location.search);
    const ci = parametros.get("ci");

    const script = document.createElement("script");

    script.src = ci + "/profile.json";

    script.onload = function() {
        mostrarPerfil(profile);
    };

    script.onerror = function() {
        document.querySelector(".profile-info").textContent =
            "No se encontró el perfil solicitado.";
    };

    if (!ci) {
        document.querySelector(".profile-info").textContent =
            "No se indicó una cédula en la dirección.";
        return;
    }

    document.head.appendChild(script);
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
