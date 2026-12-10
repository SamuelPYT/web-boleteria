const express = require("express");
const path = require("path");
const app = express();

/* Permite leer los datos enviados en el cuerpo de las peticiones */
app.use(express.json());

/* Ruta estática absoluta: funciona aunque el servidor se inicie desde otra carpeta */
app.use(express.static(path.join(__dirname, "..", "public")));

/* La raíz abre directamente la página de inicio de sesión */
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "..", "public", "login", "loginPage.html"));
});

/* Puerto en el que se ejecutará el servidor */
const PORT = process.env.PORT || 3000;

/* Array para almacenar las compras registradas por cédula */
const comprasRegistradas = [];

const ticketsData = [
  {
    id: 1,
    name: "GUAYACAN ORQUESTA",
    description: "4 décadas de la feria de Cali",
    price: 450000,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSyBGpXh66ibYNJZpJMBkZVUHbHcFJxF2Ne5B1hXDxnlg&s=10",
    availableTickets: 3,
    date: "15 de enero de 2027"
  },
  {
    id: 2,
    name: "TITO NIEVES",
    description: "Concierto de salsa en Cali",
    price: 350000,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9EgwO0zsADGOKLeE9AYjZdZJhyOuN27iNyn6uAGbjcw&s=10",
    availableTickets: 15,
    date: "20 de febrero de 2027"
  },
  {
    id: 3,
    name: "CELIA CRUZ",
    description: "Concierto de homenaje a Celia Cruz en Cali",
    price: 400000,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRo5229JYRQupwcVivq6k8AjIwEabmSMa735k2dxbS59TLg5qc45heTqopE&s=10",
    availableTickets: 20,
    date: "10 de marzo de 2027"
  },
  {
    id: 4,
    name: "SILVESTRE DANGOND",
    description: "Concierto de Silvestre Dangond en Cali",
    price: 350000,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRe8RHy3BEBG3yfaWRJRE5G2hABNo7-1dIIkJPvnMx2Lw&s=10",
    availableTickets: 30,
    date: "15 de mayo de 2027"
  }
];

/* Busca una boleta por el id del evento */
function buscarBoletaPorId(idEvento) {
  return ticketsData.find(boleta => boleta.id === idEvento);
}

/* Función para sumar los totales de las compras */
function sumarTotales(compras) {
  return compras.reduce((total, compra) => total + Number(compra.total), 0);
}

/* Usuario correcto con el que se va a validar la sesión */
const userToValidate = {
  username: "Operario",
  password: "Caliventas"
};

/* Ruta para obtener el usuario a validar */
app.get("/userToValidate", (req, res) => {
  res.json(userToValidate);
});

/* Ruta para obtener todos los tickets */
app.get("/tickets", (req, res) => {
  res.json(ticketsData);
});

/* Ruta para consultar la disponibilidad de un evento al seleccionarlo */
app.get("/disponibilidad", (req, res) => {
  const idEvento = req.query.evento;
  const boleta = buscarBoletaPorId(Number(idEvento));

  if (!boleta) {
    return res.status(404).json({ error: "Evento no encontrado" });
  }

  res.json({
    evento: boleta.name,
    disponibles: boleta.availableTickets
  });
});

/* Ruta para registrar una compra y descontar las boletas del evento */
app.post("/compras", (req, res) => {
  const { cedula, evento, cantidad, primerNombre, primerApellido } = req.body;
  const boleta = buscarBoletaPorId(Number(evento));

  if (!boleta) {
    return res.status(400).json({ error: "El evento indicado no existe" });
  }

  const cantidadBoletas = Number(cantidad);

  /* Validar que el usuario no compre más de 3 boletas */
  if (!Number.isInteger(cantidadBoletas) || cantidadBoletas < 1 || cantidadBoletas > 3) {
    return res.status(400).json({ error: "Solo se pueden comprar entre 1 y 3 boletas" });
  }

  /* Validar la cantidad de boletas */
  if (boleta.availableTickets < cantidadBoletas) {
    return res.status(409).json({
      error: "No hay boletas suficientes",
      disponibles: boleta.availableTickets
    });
  }

  /* Validar que el usuario no haya comprado más de 3 boletas por cédula registrada */
  const comprasAcumuladas = comprasRegistradas
    .filter(compra => compra.cedula === cedula)
    .reduce((total, compra) => total + Number(compra.cantidad), 0);

  if (Number(comprasAcumuladas) + cantidadBoletas > 3) {
    return res.status(400).json({ error: "No se pueden comprar más de 3 boletas por cédula registrada" });
  }

  /* Generar número de factura random */
  const numeroFactura = Math.floor(Math.random() * 1000000);

  /* Restar cantidad de boletas en cada compra */
  boleta.availableTickets -= cantidadBoletas;
  /* Acumular las compras registradas por cedula */
  comprasRegistradas.push({ cedula, evento, cantidad: cantidadBoletas, primerNombre, primerApellido, numeroFactura });

  /* Sumar los totales de las compras */
  const totalCompra = boleta.price * cantidadBoletas;

  res.json({
    ok: true,
    evento: boleta.name,
    cantidad: cantidadBoletas,
    descripcion: boleta.description,
    precioUnitario: boleta.price,
    disponibles: boleta.availableTickets,
    numeroFactura,
    total: totalCompra,
    comprador: { primerNombre, primerApellido, cedula, }
  });
});

app.listen(PORT, () => {
  console.log(`Servidor ejecutándose en puerto ${PORT}`);
});

