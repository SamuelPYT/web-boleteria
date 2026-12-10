/* Elementos de la segunda ventana */
const pestanas = document.querySelectorAll(".pestana");
const diapositivas = document.querySelectorAll(".diapositiva");
const seccionEventos = document.getElementById("seccionEventos");
let listaBoletas = [];

/* Carrusel IDS */
const containerImgs = document.getElementById("containerImgs");
const btnAnterior = document.getElementById("btnAnterior");
const btnSiguiente = document.getElementById("btnSiguiente");
let indiceActual = 0;

/* Variables de la seción de compra */
const seccionCompra = document.getElementById("seccionCompra");
const selectEvento = document.getElementById("selectEvento");
const btnComprarBoletas = document.getElementById("btnComprarBoletas");
const mensajeInicial = document.getElementById("mensajeInicial");
const seccionCarrusel = document.getElementById("seccionCarrusel");
const formularioCompra = document.getElementById("formularioCompra");

/* Deshabilitar el botón de comprar boletas si no hay más imágenes */
function actualizarBotonComprarBoletas(disabled = false) {
  btnComprarBoletas.disabled = listaBoletas.length === 0 || disabled;
  btnComprarBoletas.style.cursor = listaBoletas.length === 0 || disabled ? "not-allowed" : "pointer";
}

/* Actualizar el botón de comprar al cargar la página por primera vez */
actualizarBotonComprarBoletas();

/* Cierra la sesión y vuelve al inicio */
function cerrarSesion() {
  console.log("Cerrando sesión");
  window.location.href = "../login/loginPage.html";
}

/* Función que se va a encargar de cargar la información del servidor y mostrarlas en pantalla */
async function cargarCarousel() {
  /* Obtener la información de las boletas del servidor */
  const respuesta = await fetch("/tickets");

  if (!respuesta.ok) {
    console.log("No se pudieron obtener los eventos del servidor:", respuesta.status);
    return;
  }

  listaBoletas = await respuesta.json();
  actualizarBotonComprarBoletas();

  /* Ocultar el mensaje inicial y mostrar el carrusel */
  mensajeInicial.style.display = "none";
  seccionCarrusel.style.display = "block";

  /* Limpiar el contenido del contenedor de imágenes */
  containerImgs.innerHTML = "";

  if (listaBoletas && listaBoletas.length > 0) {
    /* Recorrer la lista de boletas y crear los elementos HTML correspondientes */
    listaBoletas.forEach(boleta => {
      const boletasAgotadas = boleta.availableTickets <= 0;

      /* Actualizar el botón de comprar si las boletas están agotadas para deshabilitarlo */
      if (boletasAgotadas) {
        actualizarBotonComprarBoletas(true);
      }

      containerImgs.innerHTML += `  
        <div class="tarjeta-boleta">
          <img src="${boleta.image}" alt="${boleta.name}">
            /* Mostrar mensaje de agotado si no hay boletas disponibles */          
           ${(boletasAgotadas) ? `
                <div class="mensaje-agotado">
                    AGOTADO
                </div>
            ` : ''}

          <div class="detalle-evento">
            <h3>${boleta.name}</h3>
            <p>${boleta.date}</p>
            <p>${boleta.description}</p>
            <p>Precio: $${boleta.price}</p>
            <p>Boletas disponibles: ${boleta.availableTickets}</p>
          </div>
        </div>
      `
    });
  }
}

/* Función para cambiar entre imagenes */
function cambiarImagenCarrusel(incrementarDecrementarNumero) {
  /* Obtener el total de boletas */
  const totalBoletas = containerImgs.children.length;

  if (totalBoletas === 0) return;

  /* Actualizar el índice actual incrementando o decrementando */
  indiceActual += incrementarDecrementarNumero;

  /* Verificar si la boleta actual está agotada para actualizar el botón de comprar */
  if (listaBoletas[indiceActual] && listaBoletas[indiceActual].availableTickets <= 0) {
    actualizarBotonComprarBoletas(true);
    /* Mostrar la sección de compra */
    seccionCompra.style.display = "none";
  } else {
    actualizarBotonComprarBoletas(false);
  }

  /* Asegurarse de que el índice esté dentro del rango válido */
  if (indiceActual < 0) {
    indiceActual = totalBoletas - 1;
  } else if (indiceActual >= totalBoletas) {
    indiceActual = 0;
  }

  /* Hacer animación del cambiar imagen */
  containerImgs.style.transform =
    `translateX(-${indiceActual * 100}%)`;

  /* Ocultar flechas si solo hay una boleta */
  btnAnterior.style.display = totalBoletas > 1 ? "flex" : "none";
  btnSiguiente.style.display = totalBoletas > 1 ? "flex" : "none";
}

/* Función para cargar el formulario de compra */
async function cargarFormularioCompra() {
  /* Mostrar la sección de compra */
  seccionCompra.style.display = "block";

  /* Insertar lista de eventos previamente obtenidos al select pero solo los que tienen boletas disponibles */
  if (listaBoletas && listaBoletas.length > 0) {
    listaBoletas.filter(
      boleta => boleta.availableTickets > 0
    ).forEach(boleta => {

      selectEvento.innerHTML +=
        `
          <option value="${boleta.id}">${boleta.name}</option>
        `
    });
  }
}

/* Función para consultar la disponibilidad de boletas de un evento */
async function consultarDisponibilidad() {
  /* Obtener el evento seleccionado desde el select */
  const eventoSeleccionado = selectEvento.value;

  /* Realizar la petición al servidor */
  const respuesta = await fetch("/disponibilidad?evento=" + eventoSeleccionado);

  if (!respuesta.ok) {
    const error = await respuesta.json();
    console.log("No se pudieron obtener los eventos del servidor:", respuesta.status);
    alert(error.error || "Ocurrió un error al consultar la disponibilidad");
    return;
  }

  /* Procesar la respuesta del servidor */
  const disponibilidad = await respuesta.json();
  /* Mostrar la disponibilidad de boletas en pantalla*/
  boletasDisponibles.textContent = `Boletas disponibles: ${disponibilidad.disponibles}`;
}

/* Función para realizar la compra de la boleta seleccionada */
async function registrarCompra(eventoFormulario) {
  /* Prevenir el comportamiento por defecto del formulario */
  eventoFormulario.preventDefault();

  /* Obtener todos los valores del formulario */
  const formData = new FormData(formularioCompra);

  /* Convertirlos los campos en un objeto */
  const datosCompra = Object.fromEntries(formData.entries());

  console.log(datosCompra);

  /* Realizar la petición al servidor */
  const respuesta = await fetch("/compras", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      cedula: datosCompra.cedula,
      evento: datosCompra.evento,
      cantidad: datosCompra.cantidadBoletas,
      primerNombre: datosCompra.primerNombre,
      primerApellido: datosCompra.primerApellido
    })
  });

  if (!respuesta.ok) {
    const error = await respuesta.json();
    console.log("No se pudieron obtener los eventos del servidor:", respuesta.status);
    alert(error.error || "Ocurrió un error al procesar la compra");
    return;
  }

  /* Procesar la respuesta del servidor */
  const resultadoCompra = await respuesta.json();

  /* Guardar información de la compra */
  sessionStorage.setItem("compra", JSON.stringify(resultadoCompra));

  alert(`
    Compra realizada con éxito para el evento: ${resultadoCompra.evento}. 
    Cantidad de boletas: ${resultadoCompra.cantidad}. 
    Boletas restantes: ${resultadoCompra.disponibles}
    `);
  limpiarFormulario();
  cargarCarousel();

  /* Redirigir a la factura */
  window.location.href = "/invoices/invoices.html";
}

/* Función para limpiar el formulario de compra */
function limpiarFormulario() {
  formularioCompra.reset();
  boletasDisponibles.textContent = "Boletas disponibles:";
}