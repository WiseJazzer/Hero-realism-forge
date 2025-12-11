import React, { useState } from 'react';
import { ImageUploader } from './components/ImageUploader';
import { ControlPanel } from './components/ControlPanel';
import { ResultDisplay } from './components/ResultDisplay';
import { ShotType, AspectRatio, GenerationResult } from './types';
import { generateCinematicImage } from './services/geminiService';

const App: React.FC = () => {
  // State
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [description, setDescription] = useState<string>('');
  const [shotType, setShotType] = useState<ShotType>(ShotType.TORSO);
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>(AspectRatio.SQUARE);
  
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [result, setResult] = useState<GenerationResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Handlers
  const handleGenerate = async () => {
    if (!selectedImage) return;

    setIsGenerating(true);
    setError(null);
    setResult(null);

    try {
      const imageUrl = await generateCinematicImage(
        selectedImage,
        description,
        shotType,
        aspectRatio
      );

      setResult({
        imageUrl,
        promptUsed: description
      });
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setError(null);
    // Optional: Keep form state or reset it. Keeping it allows easier retries.
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-200 selection:bg-indigo-500 selection:text-white">
      {/* Header */}
      <header className="bg-slate-900 border-b border-slate-800 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
              </svg>
            </div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400">
              HeroRealism Forge
            </h1>
          </div>
          <div className="text-xs text-slate-500 hidden sm:block">
            Powered by Gemini 2.5
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Controls (Sticky on Desktop) */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-slate-900 p-6 rounded-2xl shadow-xl border border-slate-800">
               <ImageUploader 
                 onImageSelected={setSelectedImage} 
                 selectedImage={selectedImage}
               />
               
               <div className="my-6 border-t border-slate-800"></div>
               
               <ControlPanel 
                 description={description}
                 setDescription={setDescription}
                 shotType={shotType}
                 setShotType={setShotType}
                 aspectRatio={aspectRatio}
                 setAspectRatio={setAspectRatio}
                 onGenerate={handleGenerate}
                 isGenerating={isGenerating}
                 isValid={!!selectedImage}
               />
               
               {error && (
                 <div className="mt-4 p-4 bg-red-900/50 border border-red-700 text-red-200 rounded-lg text-sm">
                   <strong>Error:</strong> {error}
                 </div>
               )}
            </div>
          </div>

          {/* Right Column: Results */}
          <div className="lg:col-span-7">
             {result ? (
               <ResultDisplay result={result} onReset={handleReset} />
             ) : (
               <div className="h-full flex flex-col items-center justify-center min-h-[500px] bg-slate-900/30 border-2 border-dashed border-slate-800 rounded-2xl text-slate-500 p-10 text-center">
                 {isGenerating ? (
                   <div className="space-y-4">
                      <div className="w-16 h-16 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
                      <p className="text-lg font-medium text-indigo-400 animate-pulse">Forging Reality...</p>
                      <p className="text-sm max-w-xs mx-auto">This may take up to 20 seconds. The AI is analyzing your miniature's geometry and applying realistic textures.</p>
                   </div>
                 ) : (
                   <>
                     <div className="w-24 h-24 bg-slate-800 rounded-full flex items-center justify-center mb-6">
                        <svg className="w-12 h-12 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                     </div>
                     <h3 className="text-xl font-semibold text-slate-400 mb-2">No Image Generated Yet</h3>
                     <p className="max-w-md">
                       Upload a Hero Forge screenshot and configure the settings on the left to generate a cinematic realistic version.
                     </p>
                   </>
                 )}
               </div>
             )}
          </div>
          
        </div>
      </main>
    </div>
  );
};

export default App;
