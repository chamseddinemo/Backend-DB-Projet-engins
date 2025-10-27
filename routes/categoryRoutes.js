import express from "express";
import { getCategories, getCategory, createCategory, updateCategory, deleteCategory } from "../controllers/categoryController.js";
import { protect, authorize } from "../middleware/authMiddleware.js";

const router = express.Router();

// GET /api/categories
router.get("/", getCategories);

// GET /api/categories/:id
router.get("/:id", getCategory);

// POST /api/categories (admin)
router.post("/", protect, authorize("admin"), createCategory);

// PUT /api/categories/:id (admin)
router.put("/:id", protect, authorize("admin"), updateCategory);

// DELETE /api/categories/:id (admin)
router.delete("/:id", protect, authorize("admin"), deleteCategory);

export default router;
