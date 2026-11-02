// Express treats a 4-argument middleware as an error handler, so `next` must stay.
// eslint-disable-next-line no-unused-vars
const errorHandler = (err, req, res, next) => {
  const status = err.status || err.statusCode;
  if (!(status >= 400 && status < 500)) {
    console.error(err);
    return res.status(500).json({ message: 'Internal server error' });
  }
  res.status(status).json({ message: err.message, errors: err.errors });
};

module.exports = errorHandler;
