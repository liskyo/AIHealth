declare global {
  interface Window {
    aistudio?: {
      hasSelectedApiKey: () => Promise<boolean>;
      openSelectKey: () => Promise<void>;
    };
  }
}

export enum HealthCondition {
  General_Fitness = "General_Fitness",
  Diabetes = "Diabetes",
  CKD_Stage_1_2 = "CKD_Stage_1_2",
  CKD_Stage_3 = "CKD_Stage_3",
  CKD_Stage_4_5 = "CKD_Stage_4_5",
  Dialysis = "Dialysis"
}

export enum Goal {
  Lose_Weight = "lose_weight",
  Maintain = "maintain",
  Gain_Muscle = "gain_muscle"
}

export enum Gender {
  Male = "male",
  Female = "female"
}

export enum ActivityLevel {
  Sedentary = "sedentary",
  Lightly_Active = "lightly_active",
  Moderately_Active = "moderately_active",
  Very_Active = "very_active"
}

export enum MealSource {
  Convenience_Store = "Convenience_Store",
  Buffet = "Buffet",
  Home_Cooking = "Home_Cooking"
}

export interface UserProfile {
  height: number;
  weight: number;
  age: number;
  gender: Gender;
  activity: ActivityLevel;
  condition: HealthCondition;
  goal: Goal;
}

export interface NutritionInfo {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  sodium?: number;
}

export interface MealItem {
  meal: string;
  name: string;
  source_type: string;
  ingredients: string[];
  nutrition: NutritionInfo;
  image_url?: string; // URL found by Google Search
  image_search_query: string; // Fallback query for manual search
  tips: string;
  recipe_steps?: string[];
}

export interface HealthAnalysis {
  bmi: number;
  tdee: number;
  target_calories: number;
  nutrient_limits: {
    protein_g: number | string;
    sodium_mg: number | string;
    potassium_mg: string;
  };
  warning: string;
}

export interface MealPlanResponse {
  health_analysis: HealthAnalysis;
  meal_plan: MealItem[];
}

export interface DetectedItem {
  name: string;
  estimated_weight_g: number | string;
  calories: number;
  protein: number;
  fat: number;
  carbs: number;
}

export interface ScanResult {
  detected_items: DetectedItem[];
  total_meal_nutrition: NutritionInfo;
  compliance_check: {
    status: "Safe" | "Warning" | "Danger";
    reason: string;
  };
  next_meal_suggestion: {
    advice: string;
    recommended_dish: string;
  };
  feedback_text?: string;
}
