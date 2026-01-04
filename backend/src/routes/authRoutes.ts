import express from "express";
import {
  registerUser,
  loginUser,
  getUserProfile,
  updateUserProfile,
  forgotPassword,
  resetPassword,
} from "../controllers/authControllers";
import { protect } from "../middleware/authMiddleware";
import testEmail from "../utils/testEmail";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/forgot-password", forgotPassword);
router.post("/reset-password", resetPassword);
router.get("/profile", protect, getUserProfile);
router.put("/profile", protect, updateUserProfile);

// Test email configuration
router.get("/test-email", async (req, res) => {
  try {
    await testEmail();
    res.json({
      message: "Email configuration test completed. Check server logs.",
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Email test failed", error: error.message });
  }
});

export default router;
