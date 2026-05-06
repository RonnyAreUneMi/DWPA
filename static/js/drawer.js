const drawerOverlay = document.getElementById("overlay");
const dsDrawer = document.getElementById("ds-drawer");
const btnAbrirDs = document.getElementById("btn-abrir-ds");
const btnCerrarDs = document.getElementById("btn-cerrar-ds");

function abrirDrawer() {
  dsDrawer.setAttribute("aria-hidden", "false");
  dsDrawer.classList.add("abierto");
  drawerOverlay.classList.remove("oculto");
  document.body.classList.add("bloqueado");
}

function cerrarDrawer() {
  const formModalAbierto = document
    .getElementById("form-modal")
    .classList.contains("oculto") === false;

  dsDrawer.setAttribute("aria-hidden", "true");
  dsDrawer.classList.remove("abierto");

  if (!formModalAbierto) {
    drawerOverlay.classList.add("oculto");
    document.body.classList.remove("bloqueado");
  }
}

btnAbrirDs.addEventListener("click", abrirDrawer);
btnCerrarDs.addEventListener("click", cerrarDrawer);
