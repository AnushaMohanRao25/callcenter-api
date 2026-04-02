const fs = require("fs");
const { transcribeAudio, transcribeFromUrl } = require("./speechToTextService");
const { analyseTranscript } = require("./aiAnalysisService");

/**
 * Full pipeline for uploaded audio file
 */
async function analyseCall({ filePath, originalName, language = "auto" }) {
  const startTime = Date.now();

  // Step 1: Transcribe audio
  let transcription;
  try {
    transcription = await transcribeAudio(filePath, language);
  } finally {
    // Always delete uploaded file after transcription
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
  }

  if (!transcription.transcript || transcription.transcript.trim().length < 10) {
    return {
      status: "error",
      error: "Could not extract text from audio. File may be silent or corrupted.",
      filename: originalName,
    };
  }

  // Step 2: AI Analysis
  const analysis = await analyseTranscript(
    transcription.transcript,
    transcription.language_detected
  );

  const processingTime = ((Date.now() - startTime) / 1000).toFixed(2);

  return buildResponse({ originalName, transcription, analysis, processingTime });
}

/**
 * Full pipeline for audio URL
 */
async function analyseCallFromUrl({ audioUrl, language = "auto" }) {
  const startTime = Date.now();

  // Step 1: Download + Transcribe
  const transcription = await transcribeFromUrl(audioUrl, language);

  if (!transcription.transcript || transcription.transcript.trim().length < 10) {
    return {
      status: "error",
      error: "Could not extract text from audio URL.",
      audio_url: audioUrl,
    };
  }

  // Step 2: AI Analysis
  const analysis = await analyseTranscript(
    transcription.transcript,
    transcription.language_detected
  );

  const processingTime = ((Date.now() - startTime) / 1000).toFixed(2);

  return buildResponse({
    originalName: audioUrl.split("/").pop(),
    transcription,
    analysis,
    processingTime,
    audioUrl,
  });
}

/**
 * Build final response object
 */
function buildResponse({ originalName, transcription, analysis, processingTime, audioUrl }) {
  return {
    status: "success",

    metadata: {
      filename: originalName,
      audio_url: audioUrl || null,
      processing_time_seconds: parseFloat(processingTime),
      duration_seconds: transcription.duration_seconds,
      language_detected: transcription.language_detected,
      analysed_at: new Date().toISOString(),
    },

    transcript: transcription.transcript,

    summary: analysis.summary,

    call_info: {
      agent_name: analysis.agent_name,
      customer_name: analysis.customer_name,
      call_outcome: analysis.call_outcome,
      transcript_language: analysis.transcript_language,
    },

    sop_validation: analysis.sop_validation,

    payment_categorisation: analysis.payment_categorisation,

    rejection_analysis: analysis.rejection_analysis,

    keywords: analysis.keywords,

    analytics: analysis.analytics,
  };
}

module.exports = { analyseCall, analyseCallFromUrl };