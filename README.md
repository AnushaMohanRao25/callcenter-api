# 📞 Call Centre Compliance API

Ever wondered what really happens in a call centre? 
This API listens to call recordings in Hindi, Tamil, 
Hinglish, and Tanglish — and tells you everything: 
what was said, whether the agent followed the script, 
how the customer felt, and what payment was discussed.

Built for GUVI's AI Hackathon 2026 🚀

## 🌐 Live Demo
👉 https://callcenter-api-production.up.railway.app

---

## 💡 The Problem I'm Solving

Call centres handle thousands of calls every day. 
Managers can't listen to every single call to check:
- Did the agent greet properly?
- Was the customer verified?
- Did they discuss payment options?
- Why did the customer refuse to pay?

This API does all of that **automatically** in seconds.
Just send an audio file — get back a full compliance report.

---

## 🎯 What It Does

Give it a call recording. It gives you back:

✅ **Full Transcript** — every word spoken, in any language  
✅ **Smart Summary** — what the call was actually about  
✅ **SOP Check** — did the agent follow the script?  
✅ **Payment Analysis** — EMI? Full payment? Partial?  
✅ **Rejection Reasons** — why did the customer say no?  
✅ **Sentiment** — was the customer cooperative or angry?  

---

## 🛠️ How I Built It

I wanted this to be fast, free, and accurate. So here's 
what I used and why:

### 🎤 Groq Whisper — The Ears
Whisper listens to the audio and converts it to text.
I chose Groq's version because it's the fastest Whisper 
available — and it handles Hindi and Tamil beautifully,
even when people mix languages mid-sentence (Hinglish/Tanglish).

### 🧠 Groq LLaMA — The Brain
Once we have the transcript, LLaMA reads it like a human
would. It understands context, picks up on emotions,
finds payment mentions, and checks the SOP checklist.
Much smarter than just searching for keywords.

### ⚡ Express.js — The Server
Simple, fast Node.js framework that handles incoming
requests and ties everything together.

### 🚂 Railway — The Home
Deployed on Railway so it's always online and accessible
from anywhere in the world.

---

## 🏗️ Architecture

It's a simple 3-step pipeline:
```
You send audio
      ↓
Step 1: Groq Whisper listens → converts to text
      ↓  
Step 2: Groq LLaMA reads text → understands everything
      ↓
Step 3: You get a detailed JSON report back
```

That's it. No complicated setup. No databases.
Just audio in, insights out.

---

## 📡 API Endpoints

### Check if API is running
```
GET https://callcenter-api-production.up.railway.app/
```

### Analyse audio from a URL
```
POST /api/calls/analyse-url

Headers:
  x-api-key: your_key

Body:
{
  "url": "https://example.com/call.mp3",
  "language": "auto"
}
```

### Upload an audio file directly
```
POST /api/calls/analyse

Headers:
  x-api-key: your_key

Body (form-data):
  audio: your_file.mp3
  language: auto




## 📤 Sample Response

Here's what a real response looks like:
```json
{
  "status": "success",
  "transcript": "Hello, main aapko payment ke baare mein...",
  "summary": "Agent called customer about overdue EMI. Customer agreed to pay by 15th.",
  "sop_validation": {
    "compliance_score": 72,
    "overall_compliance": "partially_compliant",
    "checks": {
      "greeting": { "passed": true, "evidence": "Hello, main bol raha hoon" },
      "customer_verification": { "passed": true, "evidence": "Aapka naam confirm karein" },
      "closing": { "passed": false, "evidence": null }
    },
    "violations": ["Agent did not close the call properly"],
    "recommendations": ["Always say thank you and goodbye"]
  },
  "payment_categorisation": {
    "categories": {
      "emi": { "count": 2, "amount_mentioned": "Rs 5000" },
      "full_payment": { "count": 0 },
      "partial_payment": { "count": 1 }
    },
    "preferred_payment_mode": "EMI"
  },
  "rejection_analysis": {
    "rejection_detected": false,
    "customer_sentiment": "cooperative"
  },
  "analytics": {
    "escalation_risk": "low",
    "follow_up_required": true,
    "follow_up_reason": "Payment commitment made for 15th"
  }
}
```

---

## 🚀 Run It Yourself

Want to run this locally? Here's how:
```bash
# 1. Clone the project
git clone https://github.com/AnushaMohanRao25/callcenter-api.git
cd callcenter-api

# 2. Install everything
npm install

# 3. Create your .env file
cp .env.example .env
# Add your GROQ_API_KEY and API_KEY

# 4. Start the server
node src/index.js

# 5. Visit http://localhost:3000
```

You'll need a free Groq API key from console.groq.com



# 📂 Project Structure
```
callcenter-api/
├── src/
│   ├── index.js              → Server starts here
│   ├── routes/
│   │   └── callRoutes.js     → API endpoints
│   ├── services/
│   │   ├── callAnalysisService.js   → Connects everything
│   │   ├── speechToTextService.js   → Talks to Whisper
│   │   └── aiAnalysisService.js     → Talks to LLaMA
│   ├── config/
│   │   └── sopTemplates.js   → The compliance rulebook
│   └── utils/
│       └── errorHandler.js   → Handles errors gracefully
└── uploads/                  → Temporary audio storage



## 🤖 AI Tools Used

I want to be transparent about the AI tools used
in building this project:

| Tool | How I used it |
|------|--------------|
| **Groq Whisper** | Converts call audio to text |
| **Groq LLaMA 3.3** | Analyses transcript for summary, SOP, payments |
