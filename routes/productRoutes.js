import express from "express";
import { getProducts, getProduct, createProduct, updateProduct, deleteProduct } from "../controllers/productController.js";
import { protect, authorize } from "../middleware/authMiddleware.js";

const router = express.Router();

// GET /api/products
router.get("/", getProducts);

// GET /api/products/:id
router.get("/:id", getProduct);

// POST /api/products (fournisseur/admin)
router.post("/", protect, authorize("fournisseur", "admin"), createProduct);

// PUT /api/products/:id
router.put("/:id", protect, authorize("fournisseur", "admin"), updateProduct);

// DELETE /api/products/:id
router.delete("/:id", protect, authorize("fournisseur", "admin"), deleteProduct);

export default router;
