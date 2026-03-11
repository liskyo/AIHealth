import { GoogleGenAI } from "@google/genai";
import { UserProfile, MealSource, MealPlanResponse, ScanResult } from "../types";
import { MEAL_PLANNER_SYSTEM_PROMPT, VISION_SYSTEM_PROMPT } from "../constants";

// Helper to clean JSON string if it comes wrapped in markdown
const cleanJsonString = (str: string): string => {
  return str.replace(/```json/g, '').replace(/```/g, '').trim();
};

const getAI = () => {
  const apiKey = process.env.API_KEY || process.env.GEMINI_API_KEY;
  
  if (!apiKey) {
    throw new Error("API_KEY is not defined. Please ensure you have selected an API key.");
  }
  return new GoogleGenAI({ apiKey });
};

export class GeminiService {
  async generateMealPlan(profile: UserProfile, source: MealSource, cuisine: string[]): Promise<MealPlanResponse> {
    const inputData = {
      user_profile: profile,
      preferences: {
        source: source,
        cuisine: cuisine,
        time_frame: "Daily"
      }
    };

    const prompt = `Input Data Structure: ${JSON.stringify(inputData)}`;

    try {
      const ai = getAI();
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
        config: {
          systemInstruction: MEAL_PLANNER_SYSTEM_PROMPT,
          responseMimeType: 'application/json',
          tools: [{ googleSearch: {} }]
        }
      });

      if (response.text) {
        const cleaned = cleanJsonString(response.text);
        return JSON.parse(cleaned) as MealPlanResponse;
      }
      throw new Error("No response text");
    } catch (error) {
      console.error("Meal Plan Generation Error:", error);
      throw error;
    }
  }

  async analyzeFoodImage(base64Image: string, profile: UserProfile): Promise<ScanResult> {
    const context = `
    User Condition: ${profile.condition}
    User Goal: ${profile.goal}
    Note: Please prioritize medical safety for the condition mentioned.
    `;

    try {
      const ai = getAI();
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: {
          parts: [
            {
              inlineData: {
                mimeType: 'image/jpeg',
                data: base64Image
              }
            },
            {
              text: `Context:\n${context}`
            }
          ]
        },
        config: {
          systemInstruction: VISION_SYSTEM_PROMPT,
          responseMimeType: 'application/json',
        }
      });

      if (response.text) {
        const cleaned = cleanJsonString(response.text);
        return JSON.parse(cleaned) as ScanResult;
      }
      throw new Error("No response text from Vision API");
    } catch (error) {
      console.error("Food Analysis Error:", error);
      throw error;
    }
  }
}

export const geminiService = new GeminiService();