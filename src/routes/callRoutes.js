const express = require("express");
const multer = require("multer");
const path = require("path");
const { v4: uuidv4 } = require("uuid");
const { analyseCall, analyseCallFromUrl } = require("../services/callAnalysisService");

const router = express.Router();

// ── Multer config ───────────────────────────────────────────
const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, `${uuidv4()}${ext}`);
  },
});

const fileFilter = (req, file, cb) => {
  const allowed = [
    "audio/mpeg",
    "audio/mp3",
    "audio/wav",
    "audio/x-wav",
    "audio/m4a",
    "audio/mp4",
    "audio/ogg",
    "audio/webm",
    "video/mp4",
    "application/octet-stream",
  ];
  if (
    allowed.includes(file.mimetype) ||
    file.originalname.match(/\.(mp3|wav|m4a|ogg|webm|mp4)$/i)
  ) {
    cb(null, true);
  } else {
    cb(new Error(`Unsupported file type: ${file.mimetype}`), false);
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 50 * 1024 * 1024 }, // 50MB
});

// ── GET /api/calls/health ───────────────────────────────────
router.get("/health", (req, res) => {
  res.json({
    status: "healthy",
    timestamp: new Date().toISOString(),
    services: {
      speech_to_text: "Groq Whisper",
      ai_analysis: "Groq LLaMA",
    },
  });
});

// ── POST /api/calls/analyse — file upload ───────────────────
router.post("/analyse", upload.single("audio"), async (req, res) => {
  if (!req.file) {
    return res.status(400).json({
      status: "error",
      error: "No audio file uploaded. Use field name: 'audio'",
    });
  }

  const result = await analyseCall({
    filePath: req.file.path,
    originalName: req.file.originalname,
    language: req.body.language || "auto",
  });

  res.json(result);
});

// ── POST /api/calls/analyse-url — audio from URL ───────────
router.post("/analyse-url", async (req, res) => {
  const { url, language } = req.body;

  if (!url) {
    return res.status(400).json({
      status: "error",
      error: "Missing 'url' in request body",
      example: {
        url: "https://example.com/recording.mp3",
        language: "auto",
      },
    });
  }

  const result = await analyseCallFromUrl({
    audioUrl: url,
    language: language || "auto",
  });

  res.json(result);
});

module.exports = router;