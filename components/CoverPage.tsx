import React from 'react';
import { ChefHat, ArrowRight, Activity, Heart, ShieldCheck } from 'lucide-react';

interface CoverPageProps {
  onStart: () => void;
}

export const CoverPage: React.FC<CoverPageProps> = ({ onStart }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-teal-100 flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-20 left-20 w-64 h-64 bg-primary-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse"></div>
      <div className="absolute top-40 right-20 w-72 h-72 bg-teal-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse delay-700"></div>
      <div className="absolute -bottom-8 left-1/2 w-80 h-80 bg-lime-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse delay-1000"></div>

      <div className="relative z-10 max-w-5xl w-full bg-white/80 backdrop-blur-md rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row border border-white/50">
        
        {/* Left side - Hero */}
        <div className="flex-1 p-8 md:p-12 flex flex-col justify-center items-start text-left">
          <div className="inline-flex items-center gap-2 bg-primary-100 text-primary-800 px-3 py-1 rounded-full text-sm font-semibold mb-6 shadow-sm">
            <Activity size={16} />
            <span>AI 智慧醫療</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-6 tracking-tight leading-tight">
            AIHealth
            <span className="block text-primary-600 text-3xl md:text-4xl mt-2">您的專屬營養管家</span>
          </h1>
          
          <p className="text-gray-600 text-lg mb-8 leading-relaxed max-w-md">
            結合尖端 AI 技術與專業營養學，為您量身打造飲食計畫。
            無論是慢性病調理還是體重管理，我們都能提供精準建議。
          </p>
          
          <button 
            onClick={onStart}
            className="group flex items-center gap-3 bg-primary-600 hover:bg-primary-700 text-white px-8 py-4 rounded-2xl text-lg font-bold transition-all shadow-lg hover:shadow-primary-500/30 transform hover:-translate-y-1 active:scale-95"
          >
            開始體驗
            <ArrowRight className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Right side - Visuals/Features */}
        <div className="flex-1 bg-gradient-to-br from-primary-900/5 to-primary-900/10 p-8 md:p-12 flex flex-col justify-center border-t md:border-t-0 md:border-l border-white/20">
          <div className="grid gap-6">
             <div className="bg-white/90 backdrop-blur p-6 rounded-2xl shadow-sm flex items-start gap-4 transform transition-all hover:scale-105 hover:shadow-md border border-white/50">
                <div className="bg-blue-100 p-3 rounded-xl text-blue-600 shrink-0">
                  <ChefHat size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-lg">智慧餐盤辨識</h3>
                  <p className="text-sm text-gray-500 mt-1 leading-relaxed">拍照即可分析營養成分，輕鬆記錄每一餐，精準計算熱量。</p>
                </div>
             </div>

             <div className="bg-white/90 backdrop-blur p-6 rounded-2xl shadow-sm flex items-start gap-4 transform transition-all hover:scale-105 hover:shadow-md border border-white/50">
                <div className="bg-rose-100 p-3 rounded-xl text-rose-600 shrink-0">
                  <Heart size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-lg">慢性病飲食調理</h3>
                  <p className="text-sm text-gray-500 mt-1 leading-relaxed">針對糖尿病、腎臟病等提供專業飲食建議，守護您的健康。</p>
                </div>
             </div>

             <div className="bg-white/90 backdrop-blur p-6 rounded-2xl shadow-sm flex items-start gap-4 transform transition-all hover:scale-105 hover:shadow-md border border-white/50">
                <div className="bg-amber-100 p-3 rounded-xl text-amber-600 shrink-0">
                  <ShieldCheck size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-lg">隱私安全保障</h3>
                  <p className="text-sm text-gray-500 mt-1 leading-relaxed">您的健康數據僅存於本地，安全無虞，請安心使用。</p>
                </div>
             </div>
          </div>
        </div>
      </div>
      
      <p className="mt-8 text-primary-800/60 text-sm font-medium flex items-center gap-2">
        Powered by Google Gemini AI
      </p>
    </div>
  );
};
