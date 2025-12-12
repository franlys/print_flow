import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Servir carpeta public
app.use(express.static(path.join(__dirname, "public")));

// Redirigir / a login
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "login.html"));
});

// Iniciar servidor
app.listen(3000, () => {
    console.log("PrintFlow Demo corriendo en http://localhost:3000");
});
