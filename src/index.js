require("dotenv").config();
require("express-async-errors");

const express = require("express");
const cors = require("cors");
const callRoutes = require("./routes/callRoutes");
const { errorHandler } = require("./utils/errorHandler");

const app = express();
const PORT = process.env.PORT || 3000;

// ── API Key Middleware ──────────────────────────────────────
app.use((req, res, next) => {
  // Skip auth for health check
  if (req.path === "/" || req.path === "/health") return next();

  const apiKey = req.headers["x-api-key"];
  if (!apiKey || apiKey !== process.env.API_KEY) {
    return res.status(401).json({
      status: "error",
      error: "Unauthorized. Invalid or missing x-api-key header.",
    });
  }
  next();
});

// ── Middleware ──────────────────────────────────────────────
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ── Routes ──────────────────────────────────────────────────
app.get("/", (req, res) => {
  res.json({
    service: "Call Centre Compliance API",
    version: "1.0.0",
    status: "running",
    supported_languages: ["Hindi", "Hinglish", "Tamil", "Tanglish"],
    supported_formats: ["mp3", "wav", "m4a", "ogg", "webm", "mp4"],
  });
});

app.get("/health", (req, res) => {
  res.json({ status: "healthy", timestamp: new Date().toISOString() });
});

app.use("/api/calls", callRoutes);

// ── Global Error Handler ────────────────────────────────────
app.use(errorHandler);

// ── Start ───────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n🚀 Server running on port ${PORT}`);
  console.log(`❤️  Health: http://localhost:${PORT}/health\n`);
});

module.exports = app;