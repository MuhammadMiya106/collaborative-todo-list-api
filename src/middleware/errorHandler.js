module.exports = (error, req, res, next) => {
  // Log details on the server; never expose stack traces to API clients.
  console.error(error);

  if (res.headersSent) return next(error);

  if (error.name === "ValidationError" || error.name === "CastError") {
    return res.status(400).json({
      error: "Request validation failed.",
      message: error.message
    });
  }

  return res.status(500).json({
    error: "Internal Server Error",
    message: "An unexpected server error occurred."
  });
};