import React from 'react';
import { AspectRatio, ShotType } from '../types';

interface ControlPanelProps {
  description: string;
  setDescription: (val: string) => void;
  shotType: ShotType;
  setShotType: (val: ShotType) => void;
  aspectRatio: AspectRatio;
  setAspectRatio: (val: AspectRatio) => void;
  onGenerate: () => void;
  isGenerating: boolean;
  isValid: boolean;
}

export const ControlPanel: React.FC<ControlPanelProps> = ({
  description,
  setDescription,
  shotType,
  setShotType,
  aspectRatio,
  setAspectRatio,
  onGenerate,
  isGenerating,
  isValid
}) => {
  return (
    <div className="space-y-6">
      {/* Shot Type Selection */}
      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">
          2. Select Shot Type
        </label>
        <div className="grid grid-cols-3 gap-3">
          {Object.values(ShotType).map((type) => (
            <button
              key={type}
              onClick={() => setShotType(type)}
              className={`
                px-3 py-2 text-sm rounded-md font-medium transition-all
                ${shotType === type 
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/30' 
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}
              `}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Aspect Ratio Selection */}
      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">
          3. Aspect Ratio
        </label>
        <div className="grid grid-cols-5 gap-2">
            {Object.entries(AspectRatio).map(([key, value]) => (
                <button
                    key={key}
                    onClick={() => setAspectRatio(value)}
                    className={`
                        px-2 py-2 text-xs rounded-md font-medium transition-all
                        ${aspectRatio === value
                        ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/30'
                        : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}
                    `}
                >
                    {value}
                </button>
            ))}
        </div>
      </div>

      {/* Description Input */}
      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">
          4. Describe Scene & Mood
        </label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="e.g., Grinning mischievously in a dimly lit tavern, holding a glowing magical dagger..."
          className="w-full h-32 px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-slate-200 placeholder-slate-500 focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
        />
        <p className="mt-2 text-xs text-slate-500">
          Tip: Describe the background, lighting, and specific expression you want to see.
        </p>
      </div>

      {/* Action Button */}
      <div className="pt-2">
        <button
          onClick={onGenerate}
          disabled={!isValid || isGenerating}
          className={`
            w-full py-4 px-6 rounded-lg font-bold text-lg tracking-wide transition-all
            ${!isValid || isGenerating
              ? 'bg-slate-700 text-slate-500 cursor-not-allowed'
              : 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white shadow-xl shadow-indigo-500/20 transform hover:-translate-y-0.5'}
          `}
        >
          {isGenerating ? (
            <span className="flex items-center justify-center">
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Forging Reality...
            </span>
          ) : (
            'GENERATE REALISTIC VERSION'
          )}
        </button>
      </div>
    </div>
  );
};
