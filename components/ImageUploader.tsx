import React, { useCallback, useState } from 'react';

interface ImageUploaderProps {
  onImageSelected: (file: File) => void;
  selectedImage: File | null;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageSelected, selectedImage }) => {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const handleFileChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onImageSelected(file);
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
    }
  }, [onImageSelected]);

  return (
    <div className="w-full">
      <label className="block text-sm font-medium text-slate-300 mb-2">
        1. Upload Hero Forge Screenshot
      </label>
      
      <div className={`
        relative border-2 border-dashed rounded-lg p-6 text-center transition-colors duration-200
        ${selectedImage ? 'border-indigo-500 bg-indigo-900/20' : 'border-slate-600 hover:border-slate-500 bg-slate-800/50'}
      `}>
        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />
        
        {previewUrl ? (
          <div className="relative h-64 w-full flex items-center justify-center">
             <img 
               src={previewUrl} 
               alt="Preview" 
               className="max-h-full max-w-full object-contain rounded shadow-lg" 
             />
             <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded pointer-events-none">
               Click to change
             </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-48 space-y-3">
             <svg className="w-12 h-12 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
             </svg>
             <p className="text-slate-300 text-sm">Click or drag a screenshot here</p>
             <p className="text-slate-500 text-xs">Supports JPG, PNG</p>
          </div>
        )}
      </div>
    </div>
  );
};
