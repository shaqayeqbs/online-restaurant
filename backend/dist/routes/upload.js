"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const multer_1 = __importDefault(require("multer"));
const cloudinary_1 = require("cloudinary");
const stream_1 = require("stream");
const router = express_1.default.Router();
// Configure Cloudinary
cloudinary_1.v2.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
});
// Configure multer
const storage = multer_1.default.memoryStorage();
const fileFilter = (req, file, // Fixed: use 'any' to avoid build errors if Multer types fail
cb) => {
    if (file.mimetype && file.mimetype.startsWith("image/")) {
        cb(null, true);
    }
    else {
        cb(new Error("Only image files are allowed!"));
    }
};
const upload = (0, multer_1.default)({
    storage,
    limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
    fileFilter,
});
// Helper function to upload buffer to Cloudinary
const uploadToCloudinary = (buffer) => {
    return new Promise((resolve, reject) => {
        const uploadStream = cloudinary_1.v2.uploader.upload_stream({
            folder: "products",
            resource_type: "auto",
        }, (error, result) => {
            if (error) {
                console.error("Cloudinary error:", error);
                reject(error);
            }
            else {
                resolve(result);
            }
        });
        const readable = stream_1.Readable.from(buffer);
        readable.pipe(uploadStream);
    });
};
// Upload endpoint
router.post("/upload", upload.single("image"), async (req, res) => {
    // TypeScript cast to add .file property to Request
    const file = req.file;
    try {
        if (!file) {
            res.status(400).json({ error: "No image file provided" });
            return;
        }
        console.log("📤 Uploading file:", file.originalname);
        console.log("📦 File size:", file.size, "bytes");
        const result = await uploadToCloudinary(file.buffer);
        console.log("✅ Upload successful:", result.secure_url);
        res.json({
            success: true,
            url: result.secure_url,
            publicId: result.public_id,
        });
    }
    catch (error) {
        console.error("❌ Upload error:", error);
        res.status(500).json({
            error: "Failed to upload image",
            message: error.message,
        });
    }
});
exports.default = router;
