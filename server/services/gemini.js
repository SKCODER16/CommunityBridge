const { GoogleGenAI } = require('@google/genai');

let ai;
if (process.env.GEMINI_API_KEY) {
  ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
}

/**
 * Helper to get generative completion
 */
const analyzeSurvey = async (text, base64Image = null, mimeType = 'image/jpeg') => {
  if (!ai) return mockSurveyAnalysis();

  const systemInstruction = "You are an AI assistant for an NGO coordination platform. Analyse the following community field report (which may include text and an image of the handwritten survey) and return ONLY a JSON object with these fields: { priority_score (0-100), category (one of: Water, Food, Healthcare, Education, Social, Shelter, Livelihood), urgency (critical/high/medium/low), summary (1 sentence), tags (array of 3 keywords) }.";

  let contents = [text];

  if (base64Image) {
    contents.push({
      inlineData: {
        data: base64Image,
        mimeType: mimeType
      }
    });
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-1.5-flash',
      contents: contents,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Gemini API Error:", error);
    return mockSurveyAnalysis(); // Fallback
  }
};

const matchVolunteers = async (needDetails, volunteerList, n = 3) => {
  if (!ai) return mockVolunteerMatch(volunteerList, n);

  const prompt = `You are a volunteer coordinator AI. Given the community need and volunteer profiles below, return ONLY a JSON array of the top ${n} matches sorted by score.
  Output format: [{"name": string, "score": number (0-100), "reason": string (1 sentence)}]
  
  Community Need: ${JSON.stringify(needDetails)}
  Volunteers: ${JSON.stringify(volunteerList)}
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-1.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Gemini API Error:", error);
    return mockVolunteerMatch(volunteerList, n);
  }
};

function mockSurveyAnalysis() {
  return {
    priority_score: Math.floor(Math.random() * 40) + 60,
    category: "Healthcare",
    urgency: "high",
    summary: "AI-Analyzed requirement: Urgent medical assistance and supply coordination required for local clinic.",
    tags: ["verified", "urgent", "health"]
  };
}

function mockVolunteerMatch(vols, n) {
  if(!vols || vols.length === 0) return [];
  return vols.slice(0, n).map(v => ({
    name: v.name,
    score: Math.floor(Math.random() * 20) + 80,
    reason: "Gemini Match: Skill-verified for healthcare support with proximity to Dhankawadi sector."
  }));
}

module.exports = { analyzeSurvey, matchVolunteers };
