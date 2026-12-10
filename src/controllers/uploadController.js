import cloudinary from "../config/cloudinary.js";

// Helper to stream buffer from Multer memoryStorage directly to Cloudinary
function uploadBufferToCloudinary(buffer, folder = "stellar_academy/cms") {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder,
        resource_type: "image",
        transformation: [{ quality: "auto", fetch_format: "auto" }],
      },
      (error, result) => {
        if (error) return reject(error);
        resolve(result);
      },
    );
    stream.end(buffer);
  });
}

// POST /api/upload
export async function uploadSingleImage(req, res, next) {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No image file provided. Please select or drop an image.",
      });
    }

    const folder = req.body?.folder || "stellar_academy/cms";
    const result = await uploadBufferToCloudinary(req.file.buffer, folder);

    res.status(200).json({
      success: true,
      url: result.secure_url,
      publicId: result.public_id,
    });
  } catch (error) {
    next(error);
  }
}
