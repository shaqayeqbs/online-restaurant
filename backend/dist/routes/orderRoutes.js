"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const orderControllers_1 = require("../controllers/orderControllers");
const authMiddleware_1 = require("../middleware/authMiddleware");
const router = express_1.default.Router();
router.get("/", authMiddleware_1.protect, orderControllers_1.getUserOrders);
router.get("/:id", authMiddleware_1.protect, orderControllers_1.getOrderById);
router.post("/", authMiddleware_1.protect, orderControllers_1.createOrder);
router.put("/:id/status", authMiddleware_1.protect, authMiddleware_1.admin, orderControllers_1.updateOrderStatus);
router.get("/admin/all", authMiddleware_1.protect, authMiddleware_1.admin, orderControllers_1.getAllOrders);
exports.default = router;
