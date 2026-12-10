/* Función para esconder o mostrar la contraseña */
function mostrarOcultarClave() {
  const password = document.getElementById("password");
  const btnMostrarClave = document.getElementById("btnMostrarClave");

  /* Validar que el campo de contraseña no esté vacío */
  if (password.value !== "") {
    if (password.type === "password") {
      password.type = "text";
      btnMostrarClave.textContent = "OCULTAR";
      return;
    }

    password.type = "password";
    btnMostrarClave.textContent = "MOSTRAR";
  }
}


/**
 * Función para validar el formulario de inicio de sesión 
 * Se carga el usuario que está en el servidor definido
*/
async function validarFormulario() {
  const usuarioInput = document.getElementById("username").value;
  const claveInput = document.getElementById("password").value;

  /* Validar que el formulario no esté vacío */
  if (usuarioInput === "" || claveInput === "") {
    alert("Por favor, complete todos los campos.");
    return;
  }

  /* Obtener el usuario correcto del servidor */
  const respuesta = await fetch("/userToValidate");

  if (!respuesta.ok) {
    alert("Servicio no disponible, inténtelo de nuevo más tarde.");
    console.log("No se pudo obtener el usuario del servidor:", respuesta.status);
    return;
  }

  const obtenerUsuarioCorrecto = await respuesta.json();

  /* Validar que el usuario y la contraseña sean correctos */
  if (usuarioInput !== obtenerUsuarioCorrecto.username || claveInput !== obtenerUsuarioCorrecto.password) {
    alert("Usuario o contraseña incorrectos.");
    return;
  }

  alert("Inicio de sesión exitoso.");
  console.log("Inicio de sesión exitoso: abriendo la ventana de eventos");
  window.location.href = "../landing/landingPage.html";
}
