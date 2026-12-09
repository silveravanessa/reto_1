
function iniciarPagina() {

    const logo = document.querySelector(".logo");

    logo.innerHTML = config.site[0] +
        "<span>" + config.site[1] + "</span>" +
        config.site[2];

    document.title = config.site.join("") + " " + config.semester;

    document.getElementById("semester-title").textContent =
        config.semester;

    document.querySelector(".search-form input").placeholder =
        config.name + "...";

    document.querySelector(".search-form button").textContent =
        config.search;

    document.querySelector("footer").textContent =
        config.copyRight;

    const lista = document.getElementById("students-list");

    function mostrarPerfiles(datos) {

        lista.innerHTML = "";

        datos.forEach(function(perfil) {

            const enlace = document.createElement("a");
            enlace.className = "student-link";
            enlace.href = "profile.html?ci=" + perfil.ci;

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

            tarjeta.addEventListener("click", function() {
                window.location.href = "profile.html?ci=" + perfil.ci;
            });

            enlace.appendChild(tarjeta);
            lista.appendChild(enlace);

        });
    }

    mostrarPerfiles(profiles);

    const formulario = document.querySelector(".search-form");

    formulario.addEventListener("submit", function(event) {

        event.preventDefault();

        const texto = formulario.querySelector("input").value.toLowerCase();

        const resultado = profiles.filter(function(perfil) {
            return perfil.name.toLowerCase().includes(texto);
        });

        mostrarPerfiles(resultado);

    });

}

document.addEventListener("DOMContentLoaded", iniciarPagina);
