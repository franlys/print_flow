import { Router } from "express";
import fs from "fs";
import path from "path";

const router = Router();
const mockPath = path.join(path.resolve(), "public", "mock", "orders.json");

// GET /api/orders
router.get("/", (req, res) => {
    try {
        const data = JSON.parse(fs.readFileSync(mockPath, "utf8"));
        res.json(data);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Error leyendo orders mock" });
    }
});

// GET /api/orders/:id
router.get("/:id", (req, res) => {
    try {
        const data = JSON.parse(fs.readFileSync(mockPath, "utf8"));
        const order = data.find(o => o.id === req.params.id);
        if (!order) return res.status(404).json({ message: "Orden no encontrada" });
        res.json(order);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Error leyendo orders mock" });
    }
});

export default router;
