
function iniciarPagina() {

    const logo = document.querySelector(".logo");

    logo.innerHTML = config.site[0] +
        "<span>" + config.site[1] + "</span>" +
        config.site[2];

    document.getElementById("semester-title").textContent =
        config.semester;

    document.querySelector(".search-form input").placeholder =
        config.name + "...";

    document.querySelector(".search-form button").textContent =
        config.search;

    document.querySelector("footer").textContent =
        config.copyRight;

}

document.addEventListener("DOMContentLoaded", iniciarPagina);
