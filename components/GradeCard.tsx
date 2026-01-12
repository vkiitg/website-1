
import React from 'react';
import { Grade } from '../types';

interface GradeCardProps {
  grade: Grade;
  isSelected: boolean;
  onClick: (grade: Grade) => void;
}

const GradeCard: React.FC<GradeCardProps> = ({ grade, isSelected, onClick }) => {
  const colors = [
    'bg-rose-400', 'bg-orange-400', 'bg-amber-400', 
    'bg-emerald-400', 'bg-sky-400', 'bg-indigo-400'
  ];
  const color = colors[grade - 1];

  return (
    <button
      onClick={() => onClick(grade)}
      className={`
        relative overflow-hidden group p-6 rounded-2xl transition-all duration-300
        ${isSelected ? 'ring-4 ring-offset-2 ring-blue-600 scale-105 shadow-xl' : 'hover:scale-105 shadow-md hover:shadow-lg'}
        ${color} text-white text-left
      `}
    >
      <div className="relative z-10">
        <h3 className="text-sm font-bold opacity-80 uppercase tracking-wider">Level</h3>
        <p className="text-3xl font-black">Grade {grade}</p>
      </div>
      <div className="absolute -right-4 -bottom-4 opacity-10 group-hover:opacity-20 transition-opacity">
        <span className="text-8xl font-black">{grade}</span>
      </div>
    </button>
  );
};

export default GradeCard;
