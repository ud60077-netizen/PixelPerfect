import React, { useEffect, useState, useRef } from 'react';
import { ProcessedImage, ResizeOptions } from '../types';
import { resizeImage, formatBytes } from '../utils/imageUtils';
import { Button } from './Button';

interface StandardResizerProps {
  initialImage: ProcessedImage;
  onReset: () => void;
}

export const StandardResizer: React.FC<StandardResizerProps> = ({ initialImage, onReset }) => {
  const [options, setOptions] = useState<ResizeOptions>({
    width: initialImage.width,
    height: initialImage.height,
    maintainAspectRatio: true,
    quality: 90,
    format: initialImage.type as any,
  });

  const [preview, setPreview] = useState<ProcessedImage>(initialImage);
  const [isProcessing, setIsProcessing] = useState(false);
  const debounceRef = useRef<NodeJS.Timeout | null>(null);

  // Calculate aspect ratio
  const aspectRatio = initialImage.width / initialImage.height;

  // Handle Input Changes
  const handleDimensionChange = (e: React.ChangeEvent<HTMLInputElement>, dimension: 'width' | 'height') => {
    const value = parseInt(e.target.value) || 0;
    
    if (options.maintainAspectRatio) {
      if (dimension === 'width') {
        setOptions(prev => ({
          ...prev,
          width: value,
          height: Math.round(value / aspectRatio)
        }));
      } else {
        setOptions(prev => ({
          ...prev,
          height: value,
          width: Math.round(value * aspectRatio)
        }));
      }
    } else {
      setOptions(prev => ({ ...prev, [dimension]: value }));
    }
  };

  // Debounced Preview Update
  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);

    debounceRef.current = setTimeout(async () => {
      if (options.width > 0 && options.height > 0) {
        setIsProcessing(true);
        try {
          const result = await resizeImage(initialImage.dataUrl, options);
          setPreview(result);
        } catch (err) {
          console.error("Resize failed", err);
        } finally {
          setIsProcessing(false);
        }
      }
    }, 300); // 300ms delay

    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [options, initialImage.dataUrl]);

  const handleDownload = () => {
    const link = document.createElement('a');
    link.download = `resized_${initialImage.name.split('.')[0]}.${options.format.split('/')[1]}`;
    link.href = preview.dataUrl;
    link.click();
  };

  return (
    <div className="flex flex-col lg:flex-row gap-8 w-full max-w-6xl mx-auto animate-fade-in">
      {/* Controls Panel */}
      <div className="w-full lg:w-1/3 bg-slate-800/50 p-6 rounded-2xl border border-slate-700 h-fit">
        <h2 className="text-xl font-bold text-white mb-6">Resize Settings</h2>
        
        <div className="space-y-6">
          {/* Dimensions */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">Width (px)</label>
              <input 
                type="number" 
                value={options.width}
                onChange={(e) => handleDimensionChange(e, 'width')}
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">Height (px)</label>
              <input 
                type="number" 
                value={options.height}
                onChange={(e) => handleDimensionChange(e, 'height')}
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
              />
            </div>
          </div>

          {/* Toggles */}
          <div className="flex items-center justify-between">
            <label className="text-sm text-slate-300">Maintain Aspect Ratio</label>
            <button 
              onClick={() => setOptions(prev => ({...prev, maintainAspectRatio: !prev.maintainAspectRatio}))}
              className={`w-12 h-6 rounded-full p-1 transition-colors ${options.maintainAspectRatio ? 'bg-primary-600' : 'bg-slate-600'}`}
            >
              <div className={`w-4 h-4 rounded-full bg-white transition-transform ${options.maintainAspectRatio ? 'translate-x-6' : 'translate-x-0'}`} />
            </button>
          </div>

          {/* Format */}
          <div>
            <label className="block text-sm font-medium text-slate-400 mb-2">Format</label>
            <div className="grid grid-cols-3 gap-2">
              {['image/jpeg', 'image/png', 'image/webp'].map(fmt => (
                <button
                  key={fmt}
                  onClick={() => setOptions(prev => ({ ...prev, format: fmt as any }))}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors border ${
                    options.format === fmt 
                      ? 'bg-primary-600 border-primary-500 text-white' 
                      : 'bg-slate-900 border-slate-700 text-slate-400 hover:bg-slate-800'
                  }`}
                >
                  {fmt.split('/')[1].toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          {/* Quality */}
          {options.format !== 'image/png' && (
            <div>
              <div className="flex justify-between mb-2">
                <label className="text-sm font-medium text-slate-400">Quality</label>
                <span className="text-sm text-primary-400">{options.quality}%</span>
              </div>
              <input 
                type="range" 
                min="1" 
                max="100" 
                value={options.quality}
                onChange={(e) => setOptions(prev => ({...prev, quality: parseInt(e.target.value)}))}
                className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-primary-500"
              />
            </div>
          )}

          <div className="pt-4 border-t border-slate-700 space-y-3">
            <div className="flex justify-between text-sm">
                <span className="text-slate-400">Original Size:</span>
                <span className="text-slate-200">{formatBytes(initialImage.size)}</span>
            </div>
            <div className="flex justify-between text-sm">
                <span className="text-slate-400">New Size (Est):</span>
                <span className="text-primary-400 font-bold">{formatBytes(preview.size)}</span>
            </div>
          </div>

          <div className="flex flex-col gap-3 pt-4">
             <Button onClick={handleDownload} className="w-full">
                Download Resized Image
             </Button>
             <Button variant="ghost" onClick={onReset} className="w-full">
                Upload New Image
             </Button>
          </div>
        </div>
      </div>

      {/* Preview Panel */}
      <div className="w-full lg:w-2/3 bg-slate-900/50 rounded-2xl flex items-center justify-center p-6 border border-slate-800 relative overflow-hidden min-h-[500px]">
        {/* Background Grid Pattern for transparency */}
        <div className="absolute inset-0 opacity-20 pointer-events-none" 
             style={{ 
               backgroundImage: 'radial-gradient(#475569 1px, transparent 1px)', 
               backgroundSize: '20px 20px' 
             }} 
        />
        
        <div className="relative z-10 max-w-full max-h-full transition-all duration-300">
             <img 
               src={preview.dataUrl} 
               alt="Preview" 
               className="max-w-full max-h-[70vh] object-contain shadow-2xl rounded-lg"
               style={{ 
                 opacity: isProcessing ? 0.5 : 1,
                 transition: 'opacity 0.2s'
               }}
             />
             {isProcessing && (
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-10 h-10 border-4 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
                </div>
             )}
        </div>
      </div>
    </div>
  );
};