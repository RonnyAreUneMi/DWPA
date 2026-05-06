const formulario = document.getElementById("formulario");
const mensajeExito = document.getElementById("mensaje-exito");

const campos = {
  nombre: {
    input: document.getElementById("nombre"),
    error: document.getElementById("error-nombre"),
    validar: (valor) => {
      if (valor.trim().length < 3) {
        return "El nombre debe tener al menos 3 caracteres.";
      }
      return "";
    },
  },
  email: {
    input: document.getElementById("email"),
    error: document.getElementById("error-email"),
    validar: (valor) => {
      const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!regex.test(valor)) {
        return "Ingresa un correo electrónico válido.";
      }
      return "";
    },
  },
  password: {
    input: document.getElementById("password"),
    error: document.getElementById("error-password"),
    validar: (valor) => {
      if (valor.length < 6) {
        return "La contraseña debe tener al menos 6 caracteres.";
      }
      return "";
    },
  },
  edad: {
    input: document.getElementById("edad"),
    error: document.getElementById("error-edad"),
    validar: (valor) => {
      const numero = Number(valor);
      if (!valor || Number.isNaN(numero)) {
        return "Ingresa una edad válida.";
      }
      if (numero < 15 || numero > 80) {
        return "La edad debe estar entre 15 y 80 años.";
      }
      return "";
    },
  },
  modalidad: {
    input: document.getElementById("modalidad"),
    error: document.getElementById("error-modalidad"),
    validar: (valor) => {
      if (!valor) {
        return "Selecciona una modalidad.";
      }
      return "";
    },
  },
};

function validarCampo(campo) {
  const mensaje = campo.validar(campo.input.value);
  campo.error.textContent = mensaje;
  if (mensaje) {
    campo.input.classList.add("invalido");
    return false;
  }
  campo.input.classList.remove("invalido");
  return true;
}

Object.values(campos).forEach((campo) => {
  campo.input.addEventListener("blur", () => validarCampo(campo));
});

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();

  let formularioValido = true;

  Object.values(campos).forEach((campo) => {
    if (!validarCampo(campo)) {
      formularioValido = false;
    }
  });

  const nivelSeleccionado = formulario.querySelector('input[name="nivel"]:checked');
  const errorNivel = document.getElementById("error-nivel");
  if (!nivelSeleccionado) {
    errorNivel.textContent = "Selecciona tu nivel de experiencia.";
    formularioValido = false;
  } else {
    errorNivel.textContent = "";
  }

  const terminos = document.getElementById("terminos");
  const errorTerminos = document.getElementById("error-terminos");
  if (!terminos.checked) {
    errorTerminos.textContent = "Debes aceptar los términos y condiciones.";
    formularioValido = false;
  } else {
    errorTerminos.textContent = "";
  }

  if (formularioValido) {
    mensajeExito.classList.remove("oculto");
    mensajeExito.textContent = `¡Gracias, ${campos.nombre.input.value.trim()}! Tu inscripción fue enviada correctamente.`;
    formulario.reset();

    setTimeout(() => {
      mensajeExito.classList.add("oculto");
      cerrarModal();
    }, 3000);
  } else {
    mensajeExito.classList.add("oculto");
  }
});
