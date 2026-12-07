const express = require("express");
const path = require("path");
const app = express();

/* Ruta estática absoluta: funciona aunque el servidor se inicie desde otra carpeta */
app.use(express.static(path.join(__dirname, "..", "public")));

/* Puerto en el que se ejecutará el servidor (3100 para las pruebas) */
const PORT = process.env.PORT || 3000;

const ticketsData = [
  {
    name: "GUAYACAN ORQUESTA",
    description: "4 décadas de la feria de Cali",
    price: 450000,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSyBGpXh66ibYNJZpJMBkZVUHbHcFJxF2Ne5B1hXDxnlg&s=10",
    availableTickets: 10,
    date: "15 de enero de 2027"
  },
  {
    name: "TITO NIEVES",
    description: "Concierto de salsa en Cali",
    price: 350000,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9EgwO0zsADGOKLeE9AYjZdZJhyOuN27iNyn6uAGbjcw&s=10",
    availableTickets: 15,
    date: "20 de febrero de 2027"
  },
  {
    name: "CELIA CRUZ",
    description: "Concierto de homenaje a Celia Cruz en Cali",
    price: 400000,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRo5229JYRQupwcVivq6k8AjIwEabmSMa735k2dxbS59TLg5qc45heTqopE&s=10",
    availableTickets: 20,
    date: "10 de marzo de 2027"
  },
  {
    name: "SILVESTRE DANGOND",
    description: "Concierto de Silvestre Dangond en Cali",
    price: 350000,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRe8RHy3BEBG3yfaWRJRE5G2hABNo7-1dIIkJPvnMx2Lw&s=10",
    availableTickets: 30,
    date: "15 de mayo de 2027"
  }
];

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

app.listen(PORT, () => {
  console.log(`Servidor ejecutándose en puerto ${PORT}`);
  // console.log("Usuario a validar: ", userToValidate);
  // console.log("Tickets disponibles: ", ticketsData);
});

