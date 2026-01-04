import express from "express";
import {
  getUserAddresses,
  getAddressById,
  createAddress,
  updateAddress,
  deleteAddress,
} from "../controllers/addressControllers";
import { protect } from "../middleware/authMiddleware";

const router = express.Router();

router.get("/", protect, getUserAddresses);
router.get("/:id", protect, getAddressById);
router.post("/", protect, createAddress);
router.put("/:id", protect, updateAddress);
router.delete("/:id", protect, deleteAddress);

export default router;
