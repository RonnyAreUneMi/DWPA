const btnInfo = document.getElementById("btn-info");
const mensajeInfo = document.getElementById("mensaje-info");

btnInfo.addEventListener("click", () => {
  mensajeInfo.classList.toggle("oculto");
  btnInfo.textContent = mensajeInfo.classList.contains("oculto")
    ? "Iniciar misión"
    : "Ocultar info";
});
