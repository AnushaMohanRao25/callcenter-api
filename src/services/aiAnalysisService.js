const axios = require("axios");
const { SOP_TEMPLATE, PAYMENT_TYPES, REJECTION_CATEGORIES } = require("../config/sopTemplates");

const GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions";
const GROQ_MODEL = "llama-3.3-70b-versatile";

/**
 * Call Groq LLaMA API
 */
async function callGroq(systemPrompt, userPrompt) {
  const response = await axios.post(
    GROQ_API_URL,
    {
      model: GROQ_MODEL,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      temperature: 0.1,
      max_tokens: 4096,
    },
    {
      headers: {
        Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
        "Content-Type": "application/json",
      },
      timeout: 60000,
    }
  );

  const content = response.data.choices[0].message.content;

  // Remove markdown code fences if present
  return content.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();
}

/**
 * Full AI analysis of transcript
 */
async function analyseTranscript(transcript, languageDetected) {
  const sopJson = JSON.stringify(SOP_TEMPLATE, null, 2);
  const paymentTypesJson = JSON.stringify(PAYMENT_TYPES, null, 2);
  const rejectionJson = JSON.stringify(REJECTION_CATEGORIES, null, 2);

  const systemPrompt = `You are an expert call centre compliance analyst 
specialising in Hindi, Tamil, Hinglish and Tanglish conversations. 
You analyse call transcripts and return ONLY valid JSON — 
no markdown, no explanation, just the JSON object.`;

  const userPrompt = `Analyse this call centre transcript and return a single JSON object.

TRANSCRIPT:
"""
${transcript}
"""

LANGUAGE DETECTED: ${languageDetected}

SOP TEMPLATE (validate against this):
${sopJson}

PAYMENT TYPES (categorise mentions):
${paymentTypesJson}

REJECTION CATEGORIES (extract from transcript):
${rejectionJson}

Return ONLY this exact JSON structure:
{
  "summary": "2-4 sentence summary of the call in English",

  "transcript_language": "Hindi/Tamil/Hinglish/Tanglish/English",

  "agent_name": "name of agent if mentioned, else null",
  "customer_name": "name of customer if mentioned, else null",
  "call_outcome": "resolved | unresolved | follow_up_required | disconnected",

  "sop_validation": {
    "overall_compliance": "compliant | partially_compliant | non_compliant",
    "compliance_score": <number 0-100>,
    "checks": {
      "greeting": {
        "passed": <true|false>,
        "evidence": "quote from transcript or null"
      },
      "customer_verification": {
        "passed": <true|false>,
        "evidence": "quote or null"
      },
      "purpose_of_call": {
        "passed": <true|false>,
        "evidence": "quote or null"
      },
      "payment_discussion": {
        "passed": <true|false>,
        "evidence": "quote or null"
      },
      "resolution_commitment": {
        "passed": <true|false>,
        "evidence": "quote or null"
      },
      "closing": {
        "passed": <true|false>,
        "evidence": "quote or null"
      }
    },
    "violations": ["list of SOP steps missed"],
    "recommendations": ["list of improvements for the agent"]
  },

  "payment_categorisation": {
    "total_payment_mentions": <number>,
    "categories": {
      "emi": {
        "count": <number>,
        "amount_mentioned": "amount or null",
        "details": "context of how EMI was discussed"
      },
      "full_payment": {
        "count": <number>,
        "amount_mentioned": "amount or null",
        "details": "context"
      },
      "partial_payment": {
        "count": <number>,
        "amount_mentioned": "amount or null",
        "details": "context"
      },
      "down_payment": {
        "count": <number>,
        "amount_mentioned": "amount or null",
        "details": "context"
      }
    },
    "preferred_payment_mode": "payment type customer agreed to or null"
  },

  "rejection_analysis": {
    "rejection_detected": <true|false>,
    "total_objections": <number>,
    "categories": [
      {
        "category": "category name",
        "reason": "reason customer gave",
        "evidence": "quote from transcript"
      }
    ],
    "customer_sentiment": "cooperative | resistant | aggressive | neutral | confused"
  },

  "keywords": {
    "payment_keywords": ["payment related words found"],
    "compliance_keywords": ["compliance related words found"],
    "escalation_keywords": ["words suggesting escalation or legal action"],
    "emotion_keywords": ["words indicating emotion"]
  },

  "analytics": {
    "escalation_risk": "low | medium | high",
    "follow_up_required": <true|false>,
    "follow_up_reason": "reason or null"
  }
}`;

  const raw = await callGroq(systemPrompt, userPrompt);

  try {
    return JSON.parse(raw);
  } catch (err) {
    const match = raw.match(/\{[\s\S]*\}/);
    if (match) return JSON.parse(match[0]);
    throw new Error(`AI returned invalid JSON: ${raw.substring(0, 200)}`);
  }
}

module.exports = { analyseTranscript };