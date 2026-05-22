const buscador = document.getElementById("buscador");
const tarjetas = document.querySelectorAll(".tarjeta");

buscador.addEventListener("keyup", function () {
    const text = buscador.Value.toLowerCase();

    tarjetas.forEach(function (tarjeta) {
        const nombre = tarjeta.textContent.toLowerCase();

        if (nombre.includes(texto)) {
            tarjeta.style.display = "block";
        } else {
            tarjeta.style.display = "none";
        }
    });
});