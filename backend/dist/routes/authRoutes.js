"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const authControllers_1 = require("../controllers/authControllers");
const authMiddleware_1 = require("../middleware/authMiddleware");
const testEmail_1 = __importDefault(require("../utils/testEmail"));
const router = express_1.default.Router();
router.post("/register", authControllers_1.registerUser);
router.post("/login", authControllers_1.loginUser);
router.post("/forgot-password", authControllers_1.forgotPassword);
router.post("/reset-password", authControllers_1.resetPassword);
router.get("/profile", authMiddleware_1.protect, authControllers_1.getUserProfile);
router.put("/profile", authMiddleware_1.protect, authControllers_1.updateUserProfile);
// Test email configuration
router.get("/test-email", async (req, res) => {
    try {
        await (0, testEmail_1.default)();
        res.json({
            message: "Email configuration test completed. Check server logs.",
        });
    }
    catch (error) {
        res
            .status(500)
            .json({ message: "Email test failed", error: error.message });
    }
});
exports.default = router;
