function notFound(req, res) {
  res.status(404).json({
    success: false,
    error: {
      code: "NOT_FOUND",
      message: "The requested route does not exist"
    }
  });
}

module.exports = notFound;
