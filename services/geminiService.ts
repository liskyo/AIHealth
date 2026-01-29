import { GoogleGenAI } from "@google/genai";
import { UserProfile, MealSource, MealPlanResponse, ScanResult } from "../types";
import { MEAL_PLANNER_SYSTEM_PROMPT, VISION_SYSTEM_PROMPT } from "../constants";

// Helper to clean JSON string if it comes wrapped in markdown
const cleanJsonString = (str: string): string => {
  return str.replace(/```json/g, '').replace(/```/g, '').trim();
};

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
      console.error("API_KEY is not defined");
    }
    this.ai = new GoogleGenAI({ apiKey: apiKey || '' });
  }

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
      // Using gemini-3-flash-preview for better reasoning and search capabilities
      // Enabled Google Search tool to find real image URLs/Information
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: [
            { role: 'user', parts: [{ text: MEAL_PLANNER_SYSTEM_PROMPT }] },
            { role: 'user', parts: [{ text: prompt }] }
        ],
        config: {
          responseMimeType: 'application/json',
          tools: [{ googleSearch: {} }] // Enable Google Search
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
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview', // Switched to Flash Preview for reliable multimodal analysis
        contents: {
          parts: [
            {
              inlineData: {
                mimeType: 'image/jpeg', // Assuming jpeg for simplicity, or detect from file
                data: base64Image
              }
            },
            {
              text: `${VISION_SYSTEM_PROMPT}\n\nContext:\n${context}`
            }
          ]
        },
        config: {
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