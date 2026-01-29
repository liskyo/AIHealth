import React from 'react';
import { UserProfile, Gender, ActivityLevel, HealthCondition, Goal } from '../types';
import { Activity, Scale, HeartPulse, ChefHat } from 'lucide-react';

interface Props {
  profile: UserProfile;
  setProfile: (p: UserProfile) => void;
  onComplete: () => void;
}

export const ProfileForm: React.FC<Props> = ({ profile, setProfile, onComplete }) => {
  
  const handleChange = (field: keyof UserProfile, value: string | number) => {
    setProfile({ ...profile, [field]: value });
  };

  const inputClass = "w-full p-3 bg-gray-700 text-white border border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none placeholder-gray-400";

  return (
    <div className="max-w-2xl mx-auto bg-white p-8 rounded-2xl shadow-xl border border-primary-100">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-800 flex items-center justify-center gap-3">
           <div className="relative">
              <ChefHat className="text-primary-500 w-8 h-8" />
              <span className="absolute -bottom-1 -right-1 bg-primary-600 text-white text-[8px] font-bold px-1 rounded-sm">AI</span>
           </div>
           建立您的健康檔案
        </h2>
        <p className="text-gray-500 mt-2">為了提供精準的 AI 建議，請填寫您的基本資料</p>
      </div>

      <div className="space-y-6">
        {/* Basic Stats */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">身高 (cm)</label>
            <input 
              type="number" 
              value={profile.height}
              onChange={(e) => handleChange('height', Number(e.target.value))}
              className={inputClass}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">體重 (kg)</label>
            <input 
              type="number" 
              value={profile.weight}
              onChange={(e) => handleChange('weight', Number(e.target.value))}
              className={inputClass}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">年齡</label>
            <input 
              type="number" 
              value={profile.age}
              onChange={(e) => handleChange('age', Number(e.target.value))}
              className={inputClass}
            />
          </div>
           <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">性別</label>
            <select 
              value={profile.gender}
              onChange={(e) => handleChange('gender', e.target.value)}
              className={inputClass}
            >
              <option value={Gender.Male}>男 (Male)</option>
              <option value={Gender.Female}>女 (Female)</option>
            </select>
          </div>
        </div>

        {/* Health & Lifestyle */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
            <Activity size={16} /> 活動量
          </label>
          <select 
            value={profile.activity}
            onChange={(e) => handleChange('activity', e.target.value)}
            className={inputClass}
          >
            <option value={ActivityLevel.Sedentary}>久坐不動 (辦公室工作)</option>
            <option value={ActivityLevel.Lightly_Active}>輕度活動 (每週運動1-3天)</option>
            <option value={ActivityLevel.Moderately_Active}>中度活動 (每週運動3-5天)</option>
            <option value={ActivityLevel.Very_Active}>高度活動 (勞力工作/頻繁運動)</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-red-600 mb-1 flex items-center gap-1 font-bold">
            <HeartPulse size={16} /> 健康狀況 (重要)
          </label>
          <select 
            value={profile.condition}
            onChange={(e) => handleChange('condition', e.target.value)}
            className={`${inputClass} border-red-500 focus:ring-red-500`}
          >
            <option value={HealthCondition.General_Fitness}>一般健康 (無慢性病)</option>
            <option value={HealthCondition.Diabetes}>糖尿病 (需控制血糖)</option>
            <option value={HealthCondition.CKD_Stage_1_2}>慢性腎臟病 CKD 1-2期</option>
            <option value={HealthCondition.CKD_Stage_3}>慢性腎臟病 CKD 3期 (需嚴格控管)</option>
            <option value={HealthCondition.CKD_Stage_4_5}>慢性腎臟病 CKD 4-5期</option>
            <option value={HealthCondition.Dialysis}>洗腎患者</option>
          </select>
          <p className="text-xs text-red-500 mt-1">* AI 將根據此設定調整關鍵營養素建議（如鉀、磷、蛋白質）</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
             <Scale size={16} /> 目標
          </label>
          <select 
            value={profile.goal}
            onChange={(e) => handleChange('goal', e.target.value)}
            className={inputClass}
          >
            <option value={Goal.Lose_Weight}>減重 (Lose Weight)</option>
            <option value={Goal.Maintain}>維持體重 (Maintain)</option>
            <option value={Goal.Gain_Muscle}>增肌 (Gain Muscle)</option>
          </select>
        </div>

        <button 
          onClick={onComplete}
          className="w-full bg-primary-600 hover:bg-primary-700 text-white font-bold py-4 rounded-xl shadow-lg transform transition active:scale-95 flex items-center justify-center text-lg mt-4"
        >
          開始使用 AIHealth
        </button>
      </div>
    </div>
  );
};