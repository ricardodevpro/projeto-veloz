const express = require("express");
const axios = require("axios");

const app = express();

app.get("/api/pedidos", async (req, res) => {
  const response = await axios.get("http://pedidos:3000/health");
  res.json(response.data);
});

app.get("/api/estoque", async (req, res) => {
  const response = await axios.get("http://estoque:3000/estoque");
  res.json(response.data);
});

app.post("/api/pagamentos", async (req, res) => {
  const response = await axios.post("http://pagamentos:3000/pagamentos");
  res.json(response.data);
});

app.listen(3000, () => {
  console.log("Gateway rodando na porta 3000");
});
