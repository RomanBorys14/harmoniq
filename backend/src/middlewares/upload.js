const multer = require('multer');
const httpError = require('../httpError');

const IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

// ponytail: trusts the client-declared mimetype; a disguised non-image fails later at Cloudinary.
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 1024 * 1024 },
  fileFilter: (req, file, cb) =>
    IMAGE_TYPES.includes(file.mimetype) ? cb(null, true) : cb(new Error('Only JPEG, PNG or WebP images are allowed')),
});

// Parses multipart/form-data with an optional image in `field` and keeps it in memory as req.file.
// File problems become 400 on that field, in the same shape as Joi validation errors.
const uploadFile = (field) => (req, res, next) =>
  upload.single(field)(req, res, (err) => {
    if (!err) return next();
    const message = err.code === 'LIMIT_FILE_SIZE' ? 'File must be at most 1 MB' : err.message;
    next(httpError(400, 'Validation error', [{ field: err.field ?? field, message }]));
  });

module.exports = uploadFile;
