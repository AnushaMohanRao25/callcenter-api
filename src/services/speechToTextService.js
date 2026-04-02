const fs = require("fs");
const path = require("path");
const axios = require("axios");
const FormData = require("form-data");

/**
 * Transcribe audio using Groq Whisper API
 * Supports Hindi, Tamil, Hinglish, Tanglish
 */
async function transcribeAudio(filePath, language = "auto") {
  if (!fs.existsSync(filePath)) {
    throw new Error(`Audio file not found: ${filePath}`);
  }

  const form = new FormData();
  form.append("file", fs.createReadStream(filePath), {
    filename: path.basename(filePath),
    contentType: "audio/mpeg",
  });
  form.append("model", "whisper-large-v3");
  form.append("response_format", "verbose_json");
  form.append(
    "prompt",
    "Call centre conversation. Agent and customer speaking."
  );

  if (language !== "auto") {
    form.append("language", language);
  }

  const response = await axios.post(
    "https://api.groq.com/openai/v1/audio/transcriptions",
    form,
    {
      headers: {
        Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
        ...form.getHeaders(),
      },
      maxBodyLength: Infinity,
      timeout: 120000,
    }
  );

  const data = response.data;

  return {
    transcript: data.text || "",
    language_detected: data.language || language,
    duration_seconds: Math.round(data.duration || 0),
  };
}

/**
 * Download audio from URL and transcribe
 */
async function transcribeFromUrl(audioUrl, language = "auto") {
  const { v4: uuidv4 } = require("uuid");
  const tmpPath = `uploads/tmp_${uuidv4()}.mp3`;

  const response = await axios.get(audioUrl, {
    responseType: "arraybuffer",
    timeout: 60000,
    headers: {
      "User-Agent": "CallCentreAnalysisBot/1.0",
    },
  });

  fs.writeFileSync(tmpPath, Buffer.from(response.data));

  try {
    const result = await transcribeAudio(tmpPath, language);
    return result;
  } finally {
    if (fs.existsSync(tmpPath)) fs.unlinkSync(tmpPath);
  }
}

module.exports = { transcribeAudio, transcribeFromUrl };