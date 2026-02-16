const express = require("express");
const app = express();

app.get("/health", (req, res) => {
  res.json({ status: "estoque ok" });
});

app.get("/estoque", (req, res) => {
  res.json({ produto: "Notebook", quantidade: 10 });
});

app.listen(3000, () => {
  console.log("Estoque rodando na porta 3000");
});
