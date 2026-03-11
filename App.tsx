import React, { useState, useEffect } from 'react';
import { ProfileForm } from './components/ProfileForm';
import { MealPlanner } from './components/MealPlanner';
import { FoodScanner } from './components/FoodScanner';
import { CoverPage } from './components/CoverPage';
import { UserProfile, Gender, ActivityLevel, HealthCondition, Goal } from './types';
import { UtensilsCrossed, ScanLine, ChefHat, KeyRound } from 'lucide-react';

const App: React.FC = () => {
  const [hasApiKey, setHasApiKey] = useState<boolean | null>(null);
  const [profile, setProfile] = useState<UserProfile>({
    height: 170,
    weight: 70,
    age: 35,
    gender: Gender.Male,
    activity: ActivityLevel.Sedentary,
    condition: HealthCondition.General_Fitness,
    goal: Goal.Lose_Weight
  });

  const [hasProfile, setHasProfile] = useState(false);
  const [showCover, setShowCover] = useState(true);
  const [activeTab, setActiveTab] = useState<'planner' | 'scanner'>('planner');

  useEffect(() => {
    const checkApiKey = async () => {
      if (window.aistudio?.hasSelectedApiKey) {
        try {
          const hasKey = await window.aistudio.hasSelectedApiKey();
          setHasApiKey(hasKey);
        } catch (e) {
          setHasApiKey(false);
        }
      } else {
        // If not in AI Studio environment, assume true or handle differently
        setHasApiKey(true);
      }
    };
    checkApiKey();
  }, []);

  const handleSelectKey = async () => {
    if (window.aistudio?.openSelectKey) {
      try {
        await window.aistudio.openSelectKey();
        setHasApiKey(true); // Assume success to mitigate race condition
      } catch (e) {
        console.error("Failed to open key selection:", e);
      }
    }
  };

  if (hasApiKey === false) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center border border-gray-100">
          <div className="w-16 h-16 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <KeyRound size={32} />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-3">需要設定 API Key</h2>
          <p className="text-gray-600 mb-8 leading-relaxed">
            為了提供您最高品質的 AI 營養分析與餐盤辨識，本應用程式使用進階的 Gemini 3.1 Pro 模型。請設定您的 API Key 以繼續使用。
          </p>
          <button
            onClick={handleSelectKey}
            className="w-full bg-primary-600 hover:bg-primary-700 text-white font-bold py-3 px-4 rounded-xl transition-colors shadow-sm"
          >
            設定 API Key
          </button>
          <p className="mt-4 text-xs text-gray-400">
            您的金鑰僅會儲存於您的瀏覽器中，不會傳送至我們的伺服器。
          </p>
        </div>
      </div>
    );
  }

  if (showCover) {
    return <CoverPage onStart={() => setShowCover(false)} />;
  }

  if (!hasProfile) {
    return (
      <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-8">
           <div className="flex justify-center items-center gap-2 mb-4">
             <div className="relative inline-block">
                <ChefHat className="w-16 h-16 text-primary-600" strokeWidth={1.5} />
                <span className="absolute -bottom-1 -right-2 bg-primary-600 text-white text-sm font-bold px-2 py-0.5 rounded-md shadow-sm border-2 border-white">AI</span>
             </div>
           </div>
           <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">AIHealth</h1>
           <p className="text-lg text-gray-600 mt-2">您的個人化 AI 醫療營養管家</p>
        </div>
        <ProfileForm 
          profile={profile} 
          setProfile={setProfile} 
          onComplete={() => setHasProfile(true)} 
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
             <div className="relative">
                <ChefHat className="w-8 h-8 text-primary-600" />
                <span className="absolute -bottom-1 -right-2 bg-primary-600 text-white text-[10px] font-bold px-1 rounded shadow-sm border border-white">AI</span>
             </div>
             <span className="font-bold text-xl text-gray-800 tracking-tight">AIHealth</span>
          </div>
          <div className="flex gap-4 text-sm text-gray-500">
            <span className="hidden sm:inline">
              {profile.gender === Gender.Male ? '男' : '女'}, {profile.age}歲, {profile.condition}
            </span>
             <button onClick={() => setHasProfile(false)} className="text-primary-600 hover:text-primary-800 underline">
               修改檔案
             </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow w-full max-w-3xl mx-auto px-4 py-6">
        
        {/* Navigation Tabs */}
        <div className="bg-white p-1 rounded-xl shadow-sm border border-gray-200 flex mb-6">
          <button
            onClick={() => setActiveTab('planner')}
            className={`flex-1 py-3 rounded-lg text-sm font-bold flex items-center justify-center gap-2 transition-all ${
              activeTab === 'planner' 
                ? 'bg-primary-50 text-primary-700 shadow-sm' 
                : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
            }`}
          >
            <UtensilsCrossed size={18} />
            營養規劃
          </button>
          <button
            onClick={() => setActiveTab('scanner')}
            className={`flex-1 py-3 rounded-lg text-sm font-bold flex items-center justify-center gap-2 transition-all ${
              activeTab === 'scanner' 
                ? 'bg-primary-50 text-primary-700 shadow-sm' 
                : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
            }`}
          >
            <ScanLine size={18} />
            餐盤辨識
          </button>
        </div>

        {/* Dynamic Content */}
        {activeTab === 'planner' ? (
          <MealPlanner profile={profile} />
        ) : (
          <FoodScanner profile={profile} />
        )}
      </main>

      {/* Disclaimer Footer */}
      <footer className="bg-white border-t border-gray-200 mt-auto">
        <div className="max-w-5xl mx-auto px-4 py-6 text-center">
           <p className="text-xs text-gray-400 leading-relaxed max-w-2xl mx-auto">
             <span className="font-bold text-gray-500 block mb-1">免責聲明</span>
             本應用程式使用 AI 技術提供營養建議，內容僅供參考，不具備醫療診斷或治療效力。
             <br/>
             慢性病患者（如糖尿病、腎臟病）在進行任何飲食調整前，請務必諮詢主治醫師或專業營養師。
           </p>
        </div>
      </footer>
    </div>
  );
};

export default App;