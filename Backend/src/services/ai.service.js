const Groq = require("groq-sdk");
const { GoogleGenAI } = require("@google/genai");

async function generateInterviewReport({
  resume,
  selfDescription,
  jobDescription
}) {
  const prompt = `
You are an expert technical interviewer and career counselor.
Analyze the candidate's resume, self description, and target job description to generate an interview report.

Return ONLY valid raw JSON.
Do not write markdown.
Do not write explanations.
Do not use markdown code blocks (\`\`\`json).

Follow this exact JSON structure:
{
  "title": "Target Job Title extracted from Job Description",
  "matchScore": 85,
  "technicalQuestion": [
    {
      "question": "Technical question 1",
      "intention": "Why interviewer asks this",
      "result": "Recommended approach and key answer points"
    }
  ],
  "behavioralQuestion": [
    {
      "question": "Behavioral question 1",
      "intention": "Why interviewer asks this",
      "result": "Recommended answer structure (e.g. STAR method)"
    }
  ],
  "skillGap": [
    {
      "skill": "Identified missing skill or area of improvement",
      "severity": "high",
      "result": "How to address this gap before the interview"
    }
  ],
  "preparationPlan": [
    {
      "day": 1,
      "focus": "Focus area for day 1",
      "task": ["Task 1", "Task 2"]
    }
  ]
}

Candidate Resume:
${resume || "Not provided"}

Candidate Self Description:
${selfDescription || "Not provided"}

Job Description:
${jobDescription || "Not provided"}
`;
  console.log()

  // Attempt 1: Try Groq API if key is present
  // if (process.env.GROQ_API_KEY) {
  //   try {
  //     const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
  //     const completion = await groq.chat.completions.create({
  //       model: "llama-3.3-70b-versatile",
  //       messages: [{ role: "user", content: prompt }],
  //       temperature: 0.2,
  //       response_format: { type: "json_object" }
  //     });
  //     const rawResponse = completion.choices[0].message.content;
  //     console.log(rawResponse);
  //     return JSON.parse(rawResponse);
  //   } catch (groqErr) {
  //     console.warn("Groq API failed or invalid key:", groqErr.message || groqErr);
  //     console.log("Attempting fallback to Google Gemini API...");
  //   }
  // }

  // Attempt 2: Fallback to Google Gemini API
  if (process.env.GOOGLE_GEN_API_KEY) {
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GOOGLE_GEN_API_KEY });
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json"
        }
      });
      const cleanText = response.text.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();
      return JSON.parse(cleanText);
    } catch (geminiErr) {
      console.error("Gemini API failed:", geminiErr.message || geminiErr);
      throw new Error("Both Groq and Gemini AI services failed. Please verify your GROQ_API_KEY or GOOGLE_GEN_API_KEY in Backend/.env");
    }
  }

  throw new Error("No valid AI API key found in Backend/.env. Please set GROQ_API_KEY or GOOGLE_GEN_API_KEY.");
}

module.exports = generateInterviewReport;