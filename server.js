const express = require("express");
const { WebSocketServer } = require("ws");

const app = express();
const port = process.env.PORT || 10000;

const server = app.listen(port, () => {
  console.log("Servidor iniciado en puerto " + port);
});

const wss = new WebSocketServer({ server });

wss.on("connection", function connection(ws) {
  console.log("Cliente conectado");
  
  ws.on("message", function message(data) {
    console.log("Mensaje recibido:", data.toString());
    ws.send("Servidor activo");
  });
});
