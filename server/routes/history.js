import { Router } from "express";
import fs from "fs";
import path from "path";

const router = Router();
const mockPath = path.join(path.resolve(), "public", "mock", "history.json");

// GET /api/history?order=ORD-001 or GET /api/history/:orderId
router.get("/", (req, res) => {
    try {
        const mock = JSON.parse(fs.readFileSync(mockPath, "utf8"));
        res.json(mock);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Error leyendo history mock" });
    }
});

router.get("/:orderId", (req, res) => {
    try {
        const mock = JSON.parse(fs.readFileSync(mockPath, "utf8"));
        if (mock.orderId === req.params.orderId) return res.json(mock);
        return res.status(404).json({ message: "Historial no encontrado" });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Error leyendo history mock" });
    }
});

export default router;
