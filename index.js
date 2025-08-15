import express from "express";
import cors from "cors";

const app = express();

// Configura o CORS para aceitar o domínio do front
app.use(cors({
  origin: "https://frontend-teste-b1ut.vercel.app"
}));

app.get("/api/saudacao", (req, res) => {
  res.json({ mensagem: "Olá do backend no Render!" });
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Servidor rodando na porta ${port}`));
