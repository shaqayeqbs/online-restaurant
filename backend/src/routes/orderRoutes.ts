import express from "express";
import {
  getUserOrders,
  getOrderById,
  createOrder,
  updateOrderStatus,
  getAllOrders,
} from "../controllers/orderControllers";
import { protect, admin } from "../middleware/authMiddleware";

const router = express.Router();

router.get("/", protect, getUserOrders);
router.get("/:id", protect, getOrderById);
router.post("/", protect, createOrder);
router.put("/:id/status", protect, admin, updateOrderStatus);
router.get("/admin/all", protect, admin, getAllOrders);

export default router;
