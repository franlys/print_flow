import { Router } from "express";
import fs from "fs";
import path from "path";
import jwt from "jsonwebtoken";

const router = Router();
const userMockPath = path.join(path.resolve(), "public", "mock", "user.json");
const SECRET = process.env.JWT_SECRET || "dev_jwt_secret";

// POST /api/auth/login
router.post("/login", (req, res) => {
    const { email } = req.body;
    try {
        const user = JSON.parse(fs.readFileSync(userMockPath, "utf8"));
        // mock validar cualquier email si coincide con el del json o permitir paso si el json es solo data display
        // Ajustado para permitir 'demo' o el mail real del mock
        // if (!email || email !== user.email) { ... } <- omitimos para demo facil

        // emitir JWT simplificado (payload: id, role)
        const token = jwt.sign({ id: user.id, role: user.role, email: user.email }, SECRET, { expiresIn: "8h" });
        return res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Error en login (mock)" });
    }
});

// GET /api/auth/me (para dashboard)
router.get("/me", (req, res) => {
    try {
        const user = JSON.parse(fs.readFileSync(userMockPath, "utf8"));
        res.json(user);
    } catch (err) {
        res.status(500).json({});
    }
});

export default router;
