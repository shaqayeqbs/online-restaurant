"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const productControllers_1 = require("../controllers/productControllers");
const router = express_1.default.Router();
// GET routes
router.get("/", productControllers_1.getAllProducts);
router.get("/categories", productControllers_1.getCategories);
router.get("/:id", productControllers_1.getProductById);
// POST routes
router.post("/", productControllers_1.createProduct);
// PUT routes
router.put("/:id", productControllers_1.updateProduct);
// DELETE routes
router.delete("/:id", productControllers_1.deleteProduct);
exports.default = router;
