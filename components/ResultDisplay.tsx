import React from 'react';
import { GenerationResult } from '../types';

interface ResultDisplayProps {
  result: GenerationResult | null;
  onReset: () => void;
}

export const ResultDisplay: React.FC<ResultDisplayProps> = ({ result, onReset }) => {
  if (!result) return null;

  return (
    <div className="bg-slate-800/50 rounded-xl p-1 shadow-2xl border border-slate-700 backdrop-blur-sm">
      <div className="relative group">
        <img 
          src={result.imageUrl} 
          alt="Generated Realistic Version" 
          className="w-full h-auto rounded-lg shadow-lg"
        />
        
        <div className="absolute top-4 right-4 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
           <a 
             href={result.imageUrl} 
             download="hero-realistic.png"
             className="bg-black/70 hover:bg-black/90 text-white p-2 rounded-full backdrop-blur-md"
             title="Download Image"
           >
             <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
             </svg>
           </a>
        </div>
      </div>
      
      <div className="p-4">
        <div className="flex justify-between items-center">
            <h3 className="text-lg font-semibold text-white">Result</h3>
            <button 
                onClick={onReset}
                className="text-sm text-slate-400 hover:text-white underline"
            >
                Start Over
            </button>
        </div>
        <p className="text-slate-400 text-xs mt-2 italic">
          "The AI attempts to maintain the character's key features while applying photorealistic textures and lighting."
        </p>
      </div>
    </div>
  );
};
