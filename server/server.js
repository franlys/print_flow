import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json());

// CORS: en local permitimos frontend en :3000; en prod usar ALLOWED_ORIGIN env
const allowed = process.env.ALLOWED_ORIGIN || "http://localhost:3000";
app.use(cors({ origin: allowed }));

// Rutas
import authRoutes from "./routes/auth.js";
import ordersRoutes from "./routes/orders.js";
import historyRoutes from "./routes/history.js";

app.use("/api/auth", authRoutes);
app.use("/api/orders", ordersRoutes);
app.use("/api/history", historyRoutes);

// Configuración para servir frontend desde backend (Opción B del plan) para facilitar test local
// Se asume que se ejecuta desde root con: node server/server.js
app.use(express.static(path.join(path.resolve(), "public")));

// Fallback para SPA (opcional, redirige todo lo no-API al index/login)
app.get('*', (req, res) => {
    if (!req.path.startsWith('/api')) {
        res.sendFile(path.join(path.resolve(), "public", "login.html"));
    }
});

// Health
app.get("/api/health", (req, res) => res.json({ status: "ok" }));

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`PrintFlow backend corriendo en ${PORT}`));
