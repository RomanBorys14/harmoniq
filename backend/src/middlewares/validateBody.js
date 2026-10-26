const httpError = require('../httpError');

// Replaces req.body with the Joi-normalized value (trimmed, lowercased email) or fails with 400 per field.
const validateBody = (schema) => (req, res, next) => {
  const { value, error } = schema.validate(req.body ?? {}, { abortEarly: false });
  if (error) {
    const errors = error.details.map((d) => ({ field: d.path[0], message: d.message }));
    return next(httpError(400, 'Validation error', errors));
  }
  req.body = value;
  next();
};

module.exports = validateBody;
