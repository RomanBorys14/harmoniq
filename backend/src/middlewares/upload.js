const multer = require('multer');
const httpError = require('../httpError');

const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 1024 * 1024 } });

// Checks the file's own bytes, not the client-declared mimetype, which anyone can fake.
const isImage = (buf) =>
  buf.subarray(0, 3).equals(Buffer.from([0xff, 0xd8, 0xff])) || // JPEG
  buf.subarray(0, 8).equals(Buffer.from('89504e470d0a1a0a', 'hex')) || // PNG
  (buf.toString('latin1', 0, 4) === 'RIFF' && buf.toString('latin1', 8, 12) === 'WEBP');

// Same shape as Joi validation errors so the frontend shows it under the file input.
const fileError = (field, message) => httpError(400, 'Validation error', [{ field, message }]);

// Parses multipart/form-data with an optional JPEG/PNG/WebP in `field` and keeps it in memory as req.file.
const uploadFile = (field) => (req, res, next) =>
  upload.single(field)(req, res, (err) => {
    if (err) {
      return next(fileError(err.field ?? field, err.code === 'LIMIT_FILE_SIZE' ? 'File must be at most 1 MB' : err.message));
    }
    if (req.file && !isImage(req.file.buffer)) return next(fileError(field, 'Only JPEG, PNG or WebP images are allowed'));
    next();
  });

module.exports = uploadFile;
