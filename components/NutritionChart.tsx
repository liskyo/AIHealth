import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { NutritionInfo } from '../types';

interface Props {
  nutrition: NutritionInfo;
}

const COLORS = ['#10B981', '#3B82F6', '#F59E0B']; // Protein (Green), Carbs (Blue), Fat (Yellow)

export const NutritionChart: React.FC<Props> = ({ nutrition }) => {
  const data = [
    { name: '蛋白質', value: nutrition.protein },
    { name: '碳水', value: nutrition.carbs },
    { name: '脂肪', value: nutrition.fat },
  ];

  return (
    <div className="w-full h-full relative">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius="65%"
            outerRadius="90%"
            paddingAngle={5}
            dataKey="value"
            stroke="none"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip 
             formatter={(value: number) => `${value}g`}
             contentStyle={{ borderRadius: '0.5rem', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} 
             itemStyle={{ fontSize: '0.875rem' }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};