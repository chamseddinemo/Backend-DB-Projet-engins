import express from "express";
import { getOrders, getOrder, createOrder, updateOrder, deleteOrder } from "../controllers/orderController.js";
import { protect, authorize } from "../middleware/authMiddleware.js";

const router = express.Router();

// GET /api/orders (admin ou fournisseur)
router.get("/", protect, authorize("admin", "fournisseur"), getOrders);

// GET /api/orders/:id (client/fournisseur/admin)
router.get("/:id", protect, getOrder);

// POST /api/orders (client)
router.post("/", protect, authorize("client"), createOrder);

// PUT /api/orders/:id (fournisseur/admin)
router.put("/:id", protect, authorize("fournisseur", "admin"), updateOrder);

// DELETE /api/orders/:id (admin)
router.delete("/:id", protect, authorize("admin"), deleteOrder);

export default router;
