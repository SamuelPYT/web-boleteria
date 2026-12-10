/* Obtener la información de la compra desde el almacenamiento local */
const compraGuardada = sessionStorage.getItem("compra");

/* Función para crear la información en la factura */
function crearFactura() {
  /* Validar que si se obtenga información de la compra 
    sino mandar al landing
  */
  if (!compraGuardada) {
    alert("No se encontró información de la compra. Redirigiendo a la página de inicio.");
    window.location.href = "/landing/landing.html";
    return;
  }

  /* Parsear la información de la compra */
  const compraStorage = JSON.parse(compraGuardada);

  document.getElementById("fechaFactura").textContent = compraStorage.fecha;

  document.getElementById("numeroFactura").textContent = compraStorage.numeroFactura;

  /* Información del comprador */
  document.getElementById("nombreComprador").textContent =
    compraStorage.comprador.primerNombre + " " +
    compraStorage.comprador.primerApellido;

  document.getElementById("cedulaComprador").textContent =
    "Cédula: " + compraStorage.comprador.cedula;

  /* Crear fila de la tabla */
  const tablaDetalle = document.getElementById("tablaDetalle");
  const fila = document.createElement("tr");

  /* Valores que se vana insertar dinamicamente en la tabla */
  const valores = [
    compraStorage.evento,
    compraStorage.descripcion,
    compraStorage.precioUnitario,
    compraStorage.cantidad,
  ];

  /* Recorrer los valores y crear celdas para la tabla */
  valores.forEach(valor => {
    const celda = document.createElement("td");
    celda.textContent = valor;
    fila.appendChild(celda);
  });

  /* Agregar la fila a la tabla */
  tablaDetalle.appendChild(fila);

  /* Mostrar totales */
  document.getElementById("subtotalFactura").textContent =
    compraStorage.total;

  document.getElementById("totalFactura").textContent =
    compraStorage.total;
}

/* Descargar factura como PDF */
function descargarFactura() {
  window.print();
}

/* Volver a la landing */
function volverLanding() {
  window.location.href = "/landing/landingPage.html";
}

/* Llamar a la función para crear la factura */
crearFactura();