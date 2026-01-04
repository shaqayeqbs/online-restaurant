"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const addressControllers_1 = require("../controllers/addressControllers");
const authMiddleware_1 = require("../middleware/authMiddleware");
const router = express_1.default.Router();
router.get("/", authMiddleware_1.protect, addressControllers_1.getUserAddresses);
router.get("/:id", authMiddleware_1.protect, addressControllers_1.getAddressById);
router.post("/", authMiddleware_1.protect, addressControllers_1.createAddress);
router.put("/:id", authMiddleware_1.protect, addressControllers_1.updateAddress);
router.delete("/:id", authMiddleware_1.protect, addressControllers_1.deleteAddress);
exports.default = router;
