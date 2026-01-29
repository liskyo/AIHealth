import React, { useState, useRef } from 'react';
import { UserProfile, ScanResult } from '../types';
import { geminiService } from '../services/geminiService';
import { Camera, Upload, AlertCircle, CheckCircle, XCircle, ArrowRight } from 'lucide-react';

interface Props {
  profile: UserProfile;
}

export const FoodScanner: React.FC<Props> = ({ profile }) => {
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ScanResult | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setResult(null); // Reset result
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = async () => {
    if (!image) return;
    setLoading(true);
    
    // Extract base64 content
    const base64Data = image.split(',')[1];

    try {
      const data = await geminiService.analyzeFoodImage(base64Data, profile);
      setResult(data);
    } catch (e) {
      console.error(e);
      alert("分析失敗，請重試");
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Safe': return 'bg-green-100 text-green-800 border-green-300';
      case 'Warning': return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'Danger': return 'bg-red-100 text-red-800 border-red-300';
      default: return 'bg-gray-100';
    }
  };

  return (
    <div className="space-y-6">
       <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100 text-center">
         <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center justify-center gap-2">
            <Camera className="text-primary-500" />
            AI 餐盤辨識
         </h2>
         <p className="text-gray-500 mb-6 text-sm">拍照上傳您的餐點，AI 將立即分析營養並提供建議</p>
         
         {!image ? (
            <div 
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-gray-300 rounded-xl p-10 cursor-pointer hover:bg-gray-50 transition flex flex-col items-center gap-4"
            >
               <div className="bg-primary-50 p-4 rounded-full text-primary-500">
                 <Upload size={32} />
               </div>
               <span className="text-gray-600 font-medium">點擊上傳或拍攝照片</span>
               <input 
                 type="file" 
                 ref={fileInputRef} 
                 accept="image/*" 
                 className="hidden" 
                 onChange={handleImageUpload}
               />
            </div>
         ) : (
            <div className="space-y-4">
              <div className="relative rounded-xl overflow-hidden mx-auto shadow-lg">
                 <img src={image} alt="Upload" className="w-full h-auto object-contain" />
                 <button 
                   onClick={() => setImage(null)}
                   className="absolute top-2 right-2 bg-white/80 p-1.5 rounded-full text-gray-700 hover:text-red-500 hover:bg-white shadow-sm transition-all"
                 >
                   <XCircle size={24} />
                 </button>
              </div>
              <button
                onClick={handleAnalyze}
                disabled={loading}
                className="w-full bg-primary-600 hover:bg-primary-700 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition disabled:opacity-50 shadow-md active:scale-95"
              >
                 {loading ? "AI 分析中..." : "開始分析"}
              </button>
            </div>
         )}
       </div>

       {result && (
         <div className="animate-fade-in space-y-4">
            {/* Status Card */}
            <div className={`p-4 rounded-xl border-l-4 ${getStatusColor(result.compliance_check.status)}`}>
               <div className="flex items-center gap-2 font-bold mb-2 text-lg">
                  {result.compliance_check.status === 'Safe' ? <CheckCircle size={24} /> : <AlertCircle size={24} />}
                  狀態: {result.compliance_check.status === 'Safe' ? '適合食用' : result.compliance_check.status === 'Warning' ? '需注意' : '不建議'}
               </div>
               <p className="text-sm opacity-90">{result.compliance_check.reason}</p>
            </div>

            {/* Analysis Grid */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
               <div className="bg-gray-50 px-4 py-3 border-b font-semibold text-gray-700">偵測到的食物</div>
               <ul className="divide-y divide-gray-100">
                  {result.detected_items.map((item, idx) => (
                    <li key={idx} className="p-4 flex justify-between items-center">
                       <div>
                          <div className="font-bold text-gray-800">{item.name}</div>
                          <div className="text-xs text-gray-500">約 {item.estimated_weight_g}g</div>
                       </div>
                       <div className="text-right text-sm">
                          <div className="font-medium text-primary-600">{item.calories} kcal</div>
                          <div className="text-xs text-gray-400">P: {item.protein}g</div>
                       </div>
                    </li>
                  ))}
               </ul>
               <div className="bg-gray-50 px-4 py-3 border-t flex justify-between font-bold text-gray-800">
                  <span>總熱量</span>
                  <span>{result.total_meal_nutrition.calories} kcal</span>
               </div>
            </div>

            {/* Next Meal Suggestion */}
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-2xl border border-blue-100">
               <h3 className="font-bold text-blue-900 mb-2 flex items-center gap-2">
                 <ArrowRight size={20}/> 下一餐建議
               </h3>
               <p className="text-blue-800 mb-4 text-sm leading-relaxed">
                 {result.next_meal_suggestion.advice}
               </p>
               <div className="bg-white p-4 rounded-xl border border-blue-200 shadow-sm">
                 <div className="text-xs text-blue-500 uppercase tracking-wide font-bold mb-1">推薦菜色</div>
                 <div className="text-lg font-bold text-gray-800">{result.next_meal_suggestion.recommended_dish}</div>
               </div>
            </div>
         </div>
       )}
    </div>
  );
};