import express, { Application, Request, Response } from "express";
import dotenv from "dotenv";
import corsMiddleware from "./middleware/cosrConfig";
import { errorHandler, notFound } from "./middleware/errorHandler";
import productRoutes from "./routes/productRoutes";
import uploadRoutes from "./routes/upload";
import authRoutes from "./routes/authRoutes";
import addressRoutes from "./routes/addressRoutes";
import orderRoutes from "./routes/orderRoutes";

// Load environment variables
dotenv.config();

const app: Application = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(corsMiddleware);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.get("/", (req: Request, res: Response) => {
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
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/addresses", addressRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/upload", uploadRoutes);

// Error handling
app.use(notFound);
app.use(errorHandler);

// Error handling
app.use(notFound);
app.use(errorHandler);

// Start server and keep it alive
app
  .listen(PORT, () => {
    console.log(`✅ Server running on http://localhost:${PORT}`);
    console.log(`📚 API Docs: http://localhost:${PORT}/api/products`);
    console.log(`🔥 Press Ctrl+C to stop\n`);
  })
  .on("error", (err: Error) => {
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

export default app;
