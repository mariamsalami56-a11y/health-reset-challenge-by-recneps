import { GoogleGenAI } from "@google/genai";

export const generateHealthTip = async (goal: string): Promise<string> => {
  if (!process.env.API_KEY) {
    console.warn("No API_KEY found. Returning mock data.");
    return "Stay consistent! Small daily improvements lead to massive long-term results. Hydrate well and listen to your body.";
  }

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Provide a short, punchy, and motivating health tip (under 30 words) for someone whose goal is: "${goal}". Tone: Energetic, professional fitness coach.`,
    });
    
    return response.text || "Keep pushing forward! Your health is your wealth.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Consistency is key. Keep showing up for yourself every single day!";
  }
};