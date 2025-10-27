import express from "express";
import { getNotifications, createNotification, markAsRead } from "../controllers/notificationController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// GET /api/notifications
router.get("/", protect, getNotifications);

// POST /api/notifications (admin ou système)
router.post("/", protect, createNotification);

// PUT /api/notifications/:id/read
router.put("/:id/read", protect, markAsRead);

export default router;
