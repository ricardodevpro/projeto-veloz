const express = require("express");
const app = express();

app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ status: "pagamentos ok" });
});

app.post("/pagamentos", (req, res) => {
  res.json({ status: "pagamento processado" });
});

app.listen(3000, () => {
  console.log("Pagamentos rodando na porta 3000");
});
