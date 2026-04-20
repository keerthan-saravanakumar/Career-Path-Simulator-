import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(apiKey);

export const generateCareerSimulation = async (career, interests) => {
  const model = genAI.getGenerativeModel({
    model: "gemini-flash-latest",
  });

  const prompt = `
  You are an expert career counselor and simulator.
  Generate a realistic career simulation for the role of "${career}".
  The user's interests/strengths are: ${interests || 'None specified'}.

  CRITICAL INSTRUCTION:
  The simulation MUST cover BOTH:
  1. How to BECOME the professional step-by-step (The years of education, exams, and preparation BEFORE getting the job).
  2. What happens AFTER (The daily routine of the actual job).

  Return the response STRICTLY as a JSON object with NO markdown formatting.
  
  The JSON structure MUST match this exactly:
  {
    "careerName": "string",
    "summary": "Short 2 sentence overview of the journey to become this, and what the job entails.",
    "difficultyLevel": "string (e.g., Hard, Moderate, Extremely Competitive)",
    "timeline": [
      {
        "year": "string (e.g., Year 1-4, Year 5)",
        "phase": "string (e.g., Undergrad, Residency)",
        "description": "string (What happens here)",
        "keyExams": ["string", "string"]
      }
    ],
    "dailyRoutine": {
      "morning": "string",
      "afternoon": "string",
      "evening": "string"
    },
    "challenges": ["string", "string"],
    "whatIfIFail": [
      {
        "alternativeCareer": "string",
        "reason": "string (Why it makes sense as a pivot)"
      }
    ]
  }
  `;

  try {
    const result = await model.generateContent({
      contents: [{ parts: [{ text: prompt }] }],
    });

    const text = result.response.text();
    
    console.log("Gemini output:", text);
    
    // Clean up potential markdown wrappers
    let cleanText = text.trim();
    if (cleanText.startsWith('```json')) {
      cleanText = cleanText.substring(7);
    } else if (cleanText.startsWith('```')) {
      cleanText = cleanText.substring(3);
    }
    
    if (cleanText.endsWith('```')) {
      cleanText = cleanText.substring(0, cleanText.length - 3);
    }

    return JSON.parse(cleanText.trim());
  } catch (error) {
    console.error("Gemini error:", error);
    throw error;
  }
};
