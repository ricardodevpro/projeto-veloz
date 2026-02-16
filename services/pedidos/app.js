const express = require("express");
const app = express();

const PORT = process.env.APP_PORT || 3000;

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.listen(PORT, () => {
  console.log(`Serviço de pedidos rodando na porta ${PORT}`);
});
