import React, { useState } from 'react';
import { AppMode, ProcessedImage } from './types';
import { ImageUploader } from './components/ImageUploader';
import { StandardResizer } from './components/StandardResizer';
import { AIResizer } from './components/AIResizer';

const App: React.FC = () => {
  const [currentImage, setCurrentImage] = useState<ProcessedImage | null>(null);
  const [mode, setMode] = useState<AppMode>(AppMode.UPLOAD);

  const handleImageSelected = (img: ProcessedImage) => {
    setCurrentImage(img);
    setMode(AppMode.STANDARD_RESIZE);
  };

  const handleReset = () => {
    setCurrentImage(null);
    setMode(AppMode.UPLOAD);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-primary-500/30">
      {/* Navbar */}
      <nav className="border-b border-slate-800 bg-slate-900/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded bg-gradient-to-tr from-primary-600 to-blue-600 flex items-center justify-center text-white font-bold text-sm">
                PX
            </div>
            <span className="text-xl font-bold text-white tracking-tight">PixelPerfect</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="text-sm text-slate-400 hover:text-white transition-colors">Documentation</a>
            <div className="text-xs px-2 py-1 rounded bg-primary-900/50 text-primary-300 border border-primary-800">
                v1.0.0
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 w-full bg-[#0f172a] p-4 sm:p-8 flex flex-col items-center">
        
        {/* Mode Switcher */}
        {currentImage && (
            <div className="mb-8 p-1 bg-slate-800 rounded-lg inline-flex shadow-lg shadow-black/20">
                <button
                    onClick={() => setMode(AppMode.STANDARD_RESIZE)}
                    className={`px-6 py-2 rounded-md text-sm font-medium transition-all ${
                        mode === AppMode.STANDARD_RESIZE
                            ? 'bg-slate-700 text-white shadow-sm'
                            : 'text-slate-400 hover:text-slate-200'
                    }`}
                >
                    Standard Resize
                </button>
                <button
                    onClick={() => setMode(AppMode.AI_EDIT)}
                    className={`px-6 py-2 rounded-md text-sm font-medium transition-all flex items-center gap-2 ${
                        mode === AppMode.AI_EDIT
                            ? 'bg-gradient-to-r from-purple-900/80 to-indigo-900/80 text-white shadow-sm ring-1 ring-purple-500/50'
                            : 'text-slate-400 hover:text-purple-300'
                    }`}
                >
                   <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                     <path fillRule="evenodd" d="M9 3.5a5.5 5.5 0 100 11 5.5 5.5 0 000-11zM2 9a7 7 0 1112.452 4.391l3.328 3.329a.75.75 0 11-1.06 1.06l-3.329-3.328A7 7 0 012 9z" clipRule="evenodd" />
                   </svg>
                    AI Magic Edit
                </button>
            </div>
        )}

        <div className="w-full max-w-7xl">
            {mode === AppMode.UPLOAD && (
                <div className="text-center py-20 space-y-6">
                    <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight">
                        Resize images with <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-blue-400">precision</span>
                    </h1>
                    <p className="text-slate-400 text-lg max-w-2xl mx-auto">
                        A modern, client-side image resizer that respects your privacy. 
                        Enhance your workflow with our optional AI-powered editing tools.
                    </p>
                    <div className="mt-12">
                        <ImageUploader onImageSelected={handleImageSelected} />
                    </div>
                    
                    {/* Features Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24 max-w-5xl mx-auto text-left">
                        <div className="p-6 rounded-2xl bg-slate-800/30 border border-slate-800">
                             <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400 mb-4">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15M20.25 3.75h-4.5m4.5 0v4.5m0-4.5L15 9m5.25 11.25h-4.5m4.5 0v-4.5m0 4.5L15 15" />
                                </svg>
                             </div>
                             <h3 className="text-lg font-semibold text-white mb-2">Instant Resizing</h3>
                             <p className="text-slate-400 text-sm">Resize locally in your browser. No server uploads for standard tasks means lightning fast processing.</p>
                        </div>
                        <div className="p-6 rounded-2xl bg-slate-800/30 border border-slate-800">
                             <div className="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center text-purple-400 mb-4">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456ZM16.894 20.567 16.5 21.75l-.394-1.183a2.25 2.25 0 0 0-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 0 0 1.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 0 0 1.423 1.423l1.183.394-1.183.394a2.25 2.25 0 0 0-1.423 1.423Z" />
                                </svg>
                             </div>
                             <h3 className="text-lg font-semibold text-white mb-2">Gemini AI Editing</h3>
                             <p className="text-slate-400 text-sm">Use Google's Gemini 2.5 Flash model to transform, fill, or creatively edit your images with text prompts.</p>
                        </div>
                        <div className="p-6 rounded-2xl bg-slate-800/30 border border-slate-800">
                             <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center text-green-400 mb-4">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 0 1-1.043 3.296 3.745 3.745 0 0 1-3.296 1.043A3.745 3.745 0 0 1 12 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 0 1-3.296-1.043 3.745 3.745 0 0 1-1.043-3.296A3.745 3.745 0 0 1 3 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 0 1 1.043-3.296 3.746 3.746 0 0 1 3.296-1.043A3.746 3.746 0 0 1 12 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 0 1 3.296 1.043 3.746 3.746 0 0 1 1.043 3.296A3.745 3.745 0 0 1 21 12Z" />
                                </svg>
                             </div>
                             <h3 className="text-lg font-semibold text-white mb-2">Quality Control</h3>
                             <p className="text-slate-400 text-sm">Full control over image format (PNG, JPG, WEBP) and quality settings to optimize file size.</p>
                        </div>
                    </div>
                </div>
            )}

            {mode === AppMode.STANDARD_RESIZE && currentImage && (
                <StandardResizer initialImage={currentImage} onReset={handleReset} />
            )}

            {mode === AppMode.AI_EDIT && currentImage && (
                <AIResizer initialImage={currentImage} onReset={handleReset} />
            )}
        </div>
      </main>
      
      <footer className="py-6 border-t border-slate-800 text-center text-slate-500 text-sm bg-slate-900">
        <p>&copy; {new Date().getFullYear()} PixelPerfect. Powered by Google Gemini.</p>
      </footer>
    </div>
  );
};

export default App;