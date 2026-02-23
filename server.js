const express = require("express");
const { WebSocketServer } = require("ws");

const app = express();
const port = process.env.PORT || 10000;

// Aquí está el cambio clave: añadimos '0.0.0.0'
const server = app.listen(port, '0.0.0.0', () => {
  console.log("Servidor iniciado en puerto " + port);
});

const wss = new WebSocketServer({ server });

wss.on("connection", function connection(ws) {
  console.log("¡Cliente conectado con éxito!");
  
  ws.on("message", function message(data) {
    console.log("Mensaje recibido:", data.toString());
    ws.send("Servidor activo y respondiendo");
  });

  ws.on("error", (error) => {
    console.error("Error en el socket:", error);
  });
});
