"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const dotenv_1 = __importDefault(require("dotenv"));
const cosrConfig_1 = __importDefault(require("./middleware/cosrConfig"));
const errorHandler_1 = require("./middleware/errorHandler");
const productRoutes_1 = __importDefault(require("./routes/productRoutes"));
const upload_1 = __importDefault(require("./routes/upload"));
const authRoutes_1 = __importDefault(require("./routes/authRoutes"));
const addressRoutes_1 = __importDefault(require("./routes/addressRoutes"));
const orderRoutes_1 = __importDefault(require("./routes/orderRoutes"));
// Load environment variables
dotenv_1.default.config();
const app = (0, express_1.default)();
const PORT = process.env.PORT || 5000;
// Middleware
app.use(cosrConfig_1.default);
app.use(express_1.default.json());
app.use(express_1.default.urlencoded({ extended: true }));
// Routes
app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Online Restaurant API is running! 🚀",
        endpoints: {
            auth: "/api/auth",
            products: "/api/products",
            addresses: "/api/addresses",
            orders: "/api/orders",
            upload: "/api/upload",
        },
    });
});
app.use("/api/auth", authRoutes_1.default);
app.use("/api/products", productRoutes_1.default);
app.use("/api/addresses", addressRoutes_1.default);
app.use("/api/orders", orderRoutes_1.default);
app.use("/api/upload", upload_1.default);
// Error handling
app.use(errorHandler_1.notFound);
app.use(errorHandler_1.errorHandler);
// Error handling
app.use(errorHandler_1.notFound);
app.use(errorHandler_1.errorHandler);
// Start server and keep it alive
app
    .listen(PORT, () => {
    console.log(`✅ Server running on http://localhost:${PORT}`);
    console.log(`📚 API Docs: http://localhost:${PORT}/api/products`);
    console.log(`🔥 Press Ctrl+C to stop\n`);
})
    .on("error", (err) => {
    console.error("❌ Server error:", err);
});
// Keep process alive
process.stdin.resume();
// Handle graceful shutdown
process.on("SIGINT", () => {
    console.log("\n👋 Shutting down gracefully...");
    process.exit(0);
});
process.on("SIGTERM", () => {
    console.log("\n👋 Shutting down gracefully...");
    process.exit(0);
});
exports.default = app;
