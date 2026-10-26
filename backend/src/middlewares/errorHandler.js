// Express treats a 4-argument middleware as an error handler, so `next` must stay.
// eslint-disable-next-line no-unused-vars
const errorHandler = (err, req, res, next) => {
  const status = err.status || err.statusCode || 500;
  if (status >= 500) {
    console.error(err);
    return res.status(status).json({ message: 'Internal server error' });
  }
  res.status(status).json({ message: err.message });
};

module.exports = errorHandler;
