import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import path from "path";
import { fileURLToPath } from "url";
import homePageRoutes from "./routes/homePageRoutes.js";
import uploadRoutes from "./routes/uploadRoutes.js";
import eventsPageRoutes from "./routes/eventsPageRoutes.js";
import contactPageRoutes from "./routes/contactPageRoutes.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.use(helmet({ crossOriginResourcePolicy: { policy: "cross-origin" } }));
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  }),
);
app.use(morgan("dev"));
app.use(express.json({ limit: "5mb" }));

// Serve uploaded campus images
app.use("/uploads", express.static(path.join(__dirname, "../uploads")));

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// Home Page CMS API
app.use("/api/pages/home", homePageRoutes);

// Events & News Page CMS API
app.use("/api/pages/events", eventsPageRoutes);

// Contact Us Page CMS & Inquiries API
app.use("/api/pages/contact", contactPageRoutes);

// Cloudinary Image Upload API
app.use("/api/upload", uploadRoutes);


// Global error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});

export default app;
