
import React, { useState } from 'react';
import { UserProfile, MealSource, MealPlanResponse } from '../types';
import { geminiService } from '../services/geminiService';
import { NutritionChart } from './NutritionChart';
import { Loader2, ChefHat, Utensils, AlertTriangle, Info, Search, Sunrise, Sun, MoonStar, ExternalLink } from 'lucide-react';

interface Props {
  profile: UserProfile;
}

const CUISINE_OPTIONS = [
  "中式 (Chinese)",
  "西式 (Western)",
  "日式 (Japanese)",
  "義式 (Italian)",
  "素食 (Vegetarian)"
];

export const MealPlanner: React.FC<Props> = ({ profile }) => {
  const [loading, setLoading] = useState(false);
  const [mealPlan, setMealPlan] = useState<MealPlanResponse | null>(null);
  const [source, setSource] = useState<MealSource>(MealSource.Convenience_Store);
  const [selectedCuisines, setSelectedCuisines] = useState<string[]>(["中式 (Chinese)"]);
  const [error, setError] = useState<string | null>(null);

  const handleCuisineToggle = (cuisine: string) => {
    setSelectedCuisines(prev => {
      if (prev.includes(cuisine)) {
        return prev.filter(c => c !== cuisine);
      } else {
        return [...prev, cuisine];
      }
    });
  };

  const handleGenerate = async () => {
    if (selectedCuisines.length === 0) {
      setError("請至少選擇一種偏好口味");
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const result = await geminiService.generateMealPlan(profile, source, selectedCuisines);
      setMealPlan(result);
    } catch (e) {
      console.error(e);
      setError("無法產生菜單，請稍後再試。建議您檢查 API Key 或稍等片刻。");
    } finally {
      setLoading(false);
    }
  };

  // Helper to determine style based on meal name
  const getMealStyle = (mealName: string) => {
    const lower = mealName.toLowerCase();
    if (lower.includes("breakfast") || lower.includes("早")) {
      return {
        bg: "bg-gradient-to-br from-amber-100 to-orange-200",
        text: "text-amber-800",
        iconColor: "text-orange-500",
        label: "早餐 BREAKFAST",
        Icon: Sunrise
      };
    } else if (lower.includes("lunch") || lower.includes("午")) {
      return {
        bg: "bg-gradient-to-br from-emerald-100 to-teal-200",
        text: "text-teal-800",
        iconColor: "text-teal-600",
        label: "午餐 LUNCH",
        Icon: Sun
      };
    } else {
      // Dinner or others
      return {
        bg: "bg-gradient-to-br from-indigo-100 to-purple-200",
        text: "text-indigo-900",
        iconColor: "text-indigo-600",
        label: "晚餐 DINNER",
        Icon: MoonStar
      };
    }
  };

  const inputClass = "w-full p-2 bg-gray-700 text-white border border-gray-600 rounded-lg outline-none focus:ring-2 focus:ring-primary-500 placeholder-gray-400";

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100">
        <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-3">
          <div className="relative">
             <ChefHat className="text-primary-500 w-8 h-8" />
             <span className="absolute -bottom-1 -right-1 bg-primary-600 text-white text-[9px] font-bold px-1 rounded-sm">AI</span>
          </div>
          AI 智慧營養規劃師
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div>
            <label className="block text-sm text-gray-600 mb-2 font-medium">飲食來源</label>
            <select 
              value={source}
              onChange={(e) => setSource(e.target.value as MealSource)}
              className={inputClass}
            >
              <option value={MealSource.Convenience_Store}>便利商店 (7-11/全家)</option>
              <option value={MealSource.Buffet}>自助餐 (Biandang)</option>
              <option value={MealSource.Home_Cooking}>在家烹飪 (Home Cooking)</option>
            </select>
          </div>
          <div>
            <label className="block text-sm text-gray-600 mb-2 font-medium">偏好口味 (可複選)</label>
            <div className="flex flex-wrap gap-2">
              {CUISINE_OPTIONS.map((cuisine) => {
                const isSelected = selectedCuisines.includes(cuisine);
                return (
                  <button
                    key={cuisine}
                    onClick={() => handleCuisineToggle(cuisine)}
                    className={`px-3 py-2 rounded-lg text-sm transition-all border ${
                      isSelected 
                        ? 'bg-primary-600 text-white border-primary-600 shadow-md' 
                        : 'bg-gray-100 text-gray-600 border-gray-200 hover:bg-gray-200'
                    }`}
                  >
                    {cuisine.split(' ')[0]}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <button 
          onClick={handleGenerate}
          disabled={loading}
          className="w-full bg-primary-600 hover:bg-primary-700 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition disabled:opacity-50 shadow-lg active:scale-95"
        >
          {loading ? <Loader2 className="animate-spin" /> : <Utensils size={20} />}
          {loading ? 'AI 正在極速規劃中...' : '生成今日菜單'}
        </button>
        {error && (
          <div className="mt-4 p-3 bg-red-50 text-red-700 border border-red-200 rounded-lg flex items-center gap-2 text-sm">
             <AlertTriangle size={16} />
             {error}
          </div>
        )}
      </div>

      {mealPlan && (
        <div className="space-y-6 animate-fade-in">
          {/* Health Analysis Card */}
          <div className="bg-primary-50 p-6 rounded-2xl border border-primary-100">
            <h3 className="font-bold text-lg text-primary-900 mb-3 flex items-center gap-2">
               <Info size={20}/> 健康分析報告
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm mb-4">
               <div className="bg-white p-3 rounded-lg shadow-sm">
                 <span className="text-gray-500 block">BMI</span>
                 <span className="font-bold text-xl">{mealPlan.health_analysis.bmi}</span>
               </div>
               <div className="bg-white p-3 rounded-lg shadow-sm">
                 <span className="text-gray-500 block">TDEE</span>
                 <span className="font-bold text-xl">{mealPlan.health_analysis.tdee}</span>
               </div>
               <div className="bg-white p-3 rounded-lg shadow-sm border-2 border-primary-500">
                 <span className="text-primary-600 block font-semibold">目標熱量</span>
                 <span className="font-bold text-xl text-primary-700">{mealPlan.health_analysis.target_calories}</span>
               </div>
               <div className="bg-white p-3 rounded-lg shadow-sm">
                 <span className="text-gray-500 block">蛋白質限制</span>
                 <span className="font-bold text-xl">{mealPlan.health_analysis.nutrient_limits.protein_g}g</span>
               </div>
            </div>
            
            {mealPlan.health_analysis.warning && (
              <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded text-red-700 flex items-start gap-2">
                <AlertTriangle className="flex-shrink-0" size={20} />
                <p>{mealPlan.health_analysis.warning}</p>
              </div>
            )}
          </div>

          {/* Meals */}
          <div className="space-y-4">
            {mealPlan.meal_plan.map((meal, idx) => {
              const style = getMealStyle(meal.meal);
              const Icon = style.Icon;

              return (
                <div key={idx} className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 flex flex-col md:flex-row min-h-[16rem]">
                  {/* Visual Representation (Text & Color Block) */}
                  <div className={`md:w-2/5 ${style.bg} p-8 flex flex-col items-center justify-center text-center relative overflow-hidden group`}>
                     {/* Decorative big icon in background */}
                     <Icon className={`absolute -bottom-8 -right-8 w-40 h-40 opacity-10 ${style.text}`} />
                     
                     <div className={`mb-4 p-4 rounded-full bg-white/30 backdrop-blur-sm shadow-sm ${style.iconColor}`}>
                        <Icon size={40} />
                     </div>
                     
                     <h3 className={`text-2xl font-black tracking-widest uppercase mb-1 ${style.text}`}>
                        {style.label}
                     </h3>
                     <div className={`h-1 w-12 bg-current opacity-30 rounded mb-6 ${style.text}`}></div>

                     {/* Manual Search Button */}
                     <a 
                        href={`https://www.google.com/search?tbm=isch&q=${encodeURIComponent(meal.image_search_query || meal.name)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-sm bg-white/90 hover:bg-white text-gray-700 px-5 py-2.5 rounded-full shadow-md hover:shadow-lg hover:text-primary-600 transition-all font-semibold z-10"
                      >
                         <Search size={16} />
                         <span>搜尋圖片</span>
                         <ExternalLink size={12} className="opacity-50" />
                      </a>
                  </div>

                  {/* Content Section */}
                  <div className="p-5 md:w-3/5 flex flex-col justify-between">
                     <div>
                        <div className="flex justify-between items-start mb-2">
                          <span className={`text-sm font-bold px-2 py-1 rounded uppercase tracking-wider bg-gray-100 text-gray-600`}>
                            {meal.meal}
                          </span>
                          <span className="text-xs text-gray-500 bg-gray-50 border border-gray-100 px-2 py-1 rounded">{meal.source_type}</span>
                        </div>
                        <h3 className="text-xl font-bold text-gray-800 mb-2">{meal.name}</h3>
                        <p className="text-gray-600 text-sm mb-4">
                          <span className="font-semibold">食材:</span> {meal.ingredients.join(', ')}
                        </p>
                        
                        {meal.recipe_steps && (
                           <div className="bg-orange-50 p-3 rounded-lg mb-4 text-sm">
                              <p className="font-bold text-orange-800 mb-1">簡易食譜:</p>
                              <ol className="list-decimal list-inside space-y-1 text-orange-900">
                                  {meal.recipe_steps.map((step, sIdx) => <li key={sIdx}>{step}</li>)}
                              </ol>
                           </div>
                        )}

                        <div className="bg-blue-50 text-blue-800 p-3 rounded-lg text-sm mb-4">
                           <span className="font-bold">💡 營養師小叮嚀:</span> {meal.tips}
                        </div>
                     </div>

                     {/* Footer: Chart & Legend */}
                     <div className="flex items-center border-t pt-4 mt-auto">
                        {/* Fixed Size Chart Container */}
                        <div className="w-24 h-24 relative flex-shrink-0">
                          <NutritionChart nutrition={meal.nutrition} />
                          <div className="absolute inset-0 flex items-center justify-center flex-col pointer-events-none">
                              <span className="text-xs font-bold text-gray-700">{meal.nutrition.calories}</span>
                              <span className="text-[10px] text-gray-400">kcal</span>
                          </div>
                        </div>
                        
                        {/* External Legend */}
                        <div className="flex-grow ml-6 grid grid-cols-1 gap-y-2 text-sm">
                            <div className="flex items-center justify-between">
                               <div className="flex items-center gap-2 text-gray-600">
                                   <div className="w-2.5 h-2.5 rounded-full bg-[#10B981]"></div>
                                   蛋白質
                               </div>
                               <span className="font-bold text-gray-900">{meal.nutrition.protein}g</span>
                            </div>
                            <div className="flex items-center justify-between">
                               <div className="flex items-center gap-2 text-gray-600">
                                   <div className="w-2.5 h-2.5 rounded-full bg-[#3B82F6]"></div>
                                   碳水
                               </div>
                               <span className="font-bold text-gray-900">{meal.nutrition.carbs}g</span>
                            </div>
                            <div className="flex items-center justify-between">
                               <div className="flex items-center gap-2 text-gray-600">
                                    <div className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]"></div>
                                   脂肪
                               </div>
                               <span className="font-bold text-gray-900">{meal.nutrition.fat}g</span>
                            </div>
                        </div>
                     </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
