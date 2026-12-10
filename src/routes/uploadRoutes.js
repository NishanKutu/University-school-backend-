import { Router } from "express";
import multer from "multer";
import { uploadSingleImage } from "../controllers/uploadController.js";

const router = Router();

// Keep file in memory buffer (max 8MB) and validate image MIME types
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 8 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (file.mimetype && file.mimetype.startsWith("image/")) {
      cb(null, true);
    } else {
      cb(new Error("Only image files (PNG, JPG, WEBP, SVG) are allowed."));
    }
  },
});

router.post("/", upload.single("image"), uploadSingleImage);

export default router;
