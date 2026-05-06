const modalOverlay = document.getElementById("overlay");
const formModal = document.getElementById("form-modal");
const btnAbrirForm = document.getElementById("btn-abrir-form");
const btnAbrirFormHero = document.getElementById("btn-abrir-form-hero");
const btnCerrarForm = document.getElementById("btn-cerrar-form");

function abrirModal() {
  formModal.classList.remove("oculto");
  modalOverlay.classList.remove("oculto");
  document.body.classList.add("bloqueado");
}

function cerrarModal() {
  const drawerAbierto = document
    .getElementById("ds-drawer")
    .classList.contains("abierto");

  formModal.classList.add("oculto");

  if (!drawerAbierto) {
    modalOverlay.classList.add("oculto");
    document.body.classList.remove("bloqueado");
  }
}

btnAbrirForm.addEventListener("click", abrirModal);
btnAbrirFormHero.addEventListener("click", abrirModal);
btnCerrarForm.addEventListener("click", cerrarModal);

modalOverlay.addEventListener("click", () => {
  cerrarDrawer();
  cerrarModal();
});

document.addEventListener("keydown", (evento) => {
  if (evento.key === "Escape") {
    cerrarDrawer();
    cerrarModal();
  }
});
