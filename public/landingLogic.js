/* Elementos de la segunda ventana */
const pestanas = document.querySelectorAll(".pestana");
const diapositivas = document.querySelectorAll(".diapositiva");
const seccionEventos = document.getElementById("seccionEventos");
const seccionCompra = document.getElementById("seccionCompra");

/* Carrusel IDS */
const containerImgs = document.getElementById("containerImgs");
const btnAnterior = document.getElementById("btnAnterior");
const btnSiguiente = document.getElementById("btnSiguiente");
let indiceActual = 0;

/* Cierra la sesión y vuelve al inicio de sesión */
function cerrarSesion() {
  console.log("Cerrando sesión");
  window.location.href = "index.html";
}

/* Función que se va a encargar de cargar la información del servidor y mostrarlas en pantalla */
async function cargarCarousel() {
  /* Obtener la información de las boletas del servidor */
  const obtenerListaBoletas = await fetch("/tickets").then(
    response => response.json()
  );

  /* Limpiar el contenido del contenedor de imágenes */
  containerImgs.innerHTML = "";

  if (obtenerListaBoletas && obtenerListaBoletas.length > 0) {
    /* Recorrer la lista de boletas y crear los elementos HTML correspondientes */
    obtenerListaBoletas.forEach(boleta => {
      containerImgs.innerHTML += `  
        <div class="tarjeta-boleta">
          <img src="${boleta.image}" alt="${boleta.name}">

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