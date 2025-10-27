import express from "express";
import { getReviews, createReview, deleteReview } from "../controllers/reviewController.js";
import { protect, authorize } from "../middleware/authMiddleware.js";

const router = express.Router();

// GET /api/reviews?productId=...
router.get("/", getReviews);

// POST /api/reviews (client)
router.post("/", protect, authorize("client"), createReview);

// DELETE /api/reviews/:id (admin ou client auteur)
router.delete("/:id", protect, deleteReview);

export default router;
