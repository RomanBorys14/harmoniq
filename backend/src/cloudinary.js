const { v2: cloudinary } = require('cloudinary');

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Uploads an image buffer (from multer memory storage) and resolves to its HTTPS URL.
const uploadImage = (buffer) =>
  new Promise((resolve, reject) => {
    cloudinary.uploader
      .upload_stream({ folder: 'harmoniq' }, (err, result) => (err ? reject(err) : resolve(result.secure_url)))
      .end(buffer);
  });

module.exports = { uploadImage };
