const httpError = require('../httpError');

// Replaces req[source] with the Joi-normalized value (trimmed, defaults, numbers from query strings) or fails with 400 per field.
const validate = (source) => (schema) => (req, res, next) => {
  const { value, error } = schema.validate(req[source] ?? {}, { abortEarly: false });
  if (error) {
    const errors = error.details.map((d) => ({ field: d.path[0], message: d.message }));
    return next(httpError(400, 'Validation error', errors));
  }
  // Express 5 makes req.query a getter, so plain assignment would not stick.
  Object.defineProperty(req, source, { value, writable: true, enumerable: true, configurable: true });
  next();
};

// router.param handler. Strict 24-hex check: mongoose's isValidObjectId also accepts any 12-character string.
const validateId = (req, res, next, id) => next(/^[0-9a-f]{24}$/i.test(id) ? undefined : httpError(400, 'Invalid id'));

module.exports = { validateBody: validate('body'), validateQuery: validate('query'), validateId };
