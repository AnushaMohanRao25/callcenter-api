function errorHandler(err, req, res, next) {
  console.error("❌ Error:", err.message);

  if (err.code === "LIMIT_FILE_SIZE") {
    return res.status(400).json({
      status: "error",
      error: "File too large. Maximum size is 50MB.",
    });
  }

  if (err.message && err.message.includes("Unsupported file type")) {
    return res.status(400).json({
      status: "error",
      error: err.message,
      supported_formats: ["mp3", "wav", "m4a", "ogg", "webm", "mp4"],
    });
  }

  if (err.response?.status === 401) {
    return res.status(502).json({
      status: "error",
      error: "AI service authentication failed. Check your API keys.",
    });
  }

  if (err.response?.status === 429) {
    return res.status(429).json({
      status: "error",
      error: "Rate limit exceeded. Please try again in a moment.",
    });
  }

  if (err.code === "ECONNABORTED" || err.code === "ETIMEDOUT") {
    return res.status(504).json({
      status: "error",
      error: "Request timed out. Audio file may be too large.",
    });
  }

  res.status(500).json({
    status: "error",
    error: err.message || "Internal server error",
  });
}

module.exports = { errorHandler };