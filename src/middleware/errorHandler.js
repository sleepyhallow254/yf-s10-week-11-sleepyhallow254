// Central error handler
module.exports = function errorHandler(err, req, res, next) {
  // eslint-disable-line no-unused-vars
  console.error(err);

  const status = err.statusCode || 500;

  if (res.headersSent) {
    return next(err);
  }

  res.status(status).json({
    error: status === 500 ? 'Server error' : err.message,
  });
};

