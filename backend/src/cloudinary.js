const { v2: cloudinary } = require('cloudinary');

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Uploads an image buffer (from multer memory storage) and resolves to its HTTPS URL and Cloudinary public_id.
const uploadImage = (buffer) =>
  new Promise((resolve, reject) => {
    cloudinary.uploader
      .upload_stream({ folder: 'harmoniq' }, (err, result) =>
        err ? reject(err) : resolve({ url: result.secure_url, publicId: result.public_id }),
      )
      .end(buffer);
  });

// Never rejects and is not awaited by callers: cleanup must not fail or delay the user's request.
const deleteImage = async (publicId) => {
  if (!publicId) return; // seed and older records
  try {
    await cloudinary.uploader.destroy(publicId);
  } catch (err) {
    console.error('Failed to delete image from Cloudinary:', publicId, err);
  }
};

module.exports = { uploadImage, deleteImage };
