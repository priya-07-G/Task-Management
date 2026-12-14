// For URLs that do not exist
const notFound = (req, res, next) => {
  const error = new Error(`Route not found: ${req.originalUrl}`);
  error.statusCode = 404;
  next(error);
};

// One place that turns every error into a clean JSON response
const errorHandler = (err, req, res, next) => {
  let statusCode = err.statusCode || 500;
  let message = err.message || "Server error";

  // Mongoose validation error (missing title, wrong status, etc.)
  if (err.name === "ValidationError") {
    statusCode = 400;
    message = Object.values(err.errors).map((e) => e.message).join(", ");
  }

  // Wrong type of value (bad id or bad date)
  if (err.name === "CastError") {
    statusCode = 400;
    message = err.path === "_id" ? "Invalid task ID" : `Invalid value for ${err.path}`;
  }

  // Broken JSON sent in the request body
  if (err.type === "entity.parse.failed") {
    statusCode = 400;
    message = "Invalid JSON in request body";
  }

  if (statusCode === 500) console.error(err);

  res.status(statusCode).json({ success: false, message });
};

module.exports = { notFound, errorHandler };
