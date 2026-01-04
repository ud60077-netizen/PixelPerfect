import React, { useState } from 'react';
import { ProcessedImage } from '../types';
import { generateEditedImage, suggestOptimizations } from '../services/geminiService';
import { Button } from './Button';
import ReactMarkdown from 'react-markdown'; // Assuming we can use basic rendering or just text
import { formatBytes } from '../utils/imageUtils';

interface AIResizerProps {
  initialImage: ProcessedImage;
  onReset: () => void;
}

export const AIResizer: React.FC<AIResizerProps> = ({ initialImage, onReset }) => {
  const [prompt, setPrompt] = useState('');
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState<string>('');
  const [analyzing, setAnalyzing] = useState(false);

  const handleGenerate = async () => {
    if (!prompt) return;
    setLoading(true);
    setResultImage(null);
    try {
      const result = await generateEditedImage(initialImage.dataUrl, prompt);
      if (result) {
        setResultImage(result);
      } else {
        alert("AI could not generate the image. Please try a different prompt.");
      }
    } catch (error) {
      console.error(error);
      alert("Failed to generate image. Please check your API Key or try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleAnalysis = async () => {
    setAnalyzing(true);
    const result = await suggestOptimizations(initialImage.dataUrl);
    setAnalysis(result);
    setAnalyzing(false);
  };

  const handleDownload = () => {
    if (!resultImage) return;
    const link = document.createElement('a');
    link.download = `ai_edited_${Date.now()}.png`;
    link.href = resultImage;
    link.click();
  };

  return (
    <div className="w-full max-w-6xl mx-auto flex flex-col lg:flex-row gap-8 animate-fade-in">
        
        {/* Sidebar Controls */}
        <div className="w-full lg:w-1/3 space-y-6">
            <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700">
                <div className="flex items-center gap-2 mb-4 text-purple-400">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                        <path fillRule="evenodd" d="M9 4.5a.75.75 0 0 1 .721.544l.813 2.846a3.75 3.75 0 0 0 2.576 2.576l2.846.813a.75.75 0 0 1 0 1.442l-2.846.813a3.75 3.75 0 0 0-2.576 2.576l-.813 2.846a.75.75 0 0 1-1.442 0l-.813-2.846a3.75 3.75 0 0 0-2.576-2.576l-2.846-.813a.75.75 0 0 1 0-1.442l2.846-.813a3.75 3.75 0 0 0 2.576-2.576l.813-2.846A.75.75 0 0 1 9 4.5ZM1.5 9.75a.75.75 0 0 1 .75.75V15c0 .414.336.75.75.75h18a.75.75 0 0 1 .75.75v3a.75.75 0 0 1-.75.75H3a.75.75 0 0 1-.75-.75v-9.75ZM6 20.25a.75.75 0 0 1 .75.75v.75h9v-.75a.75.75 0 0 1 1.5 0v.75h.75a.75.75 0 0 1 0 1.5h-12a.75.75 0 0 1 0-1.5h.75v-.75A.75.75 0 0 1 6 20.25Z" clipRule="evenodd" />
                    </svg>
                    <h2 className="text-xl font-bold text-white">Generative Edit</h2>
                </div>
                
                <p className="text-slate-400 text-sm mb-4">
                    Describe how you want to change the image. The AI will regenerate the image based on your prompt and the original image.
                </p>

                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">Prompt</label>
                        <textarea
                            value={prompt}
                            onChange={(e) => setPrompt(e.target.value)}
                            placeholder="e.g., Make it look like a sketch, Turn the background into a snowy mountain, Make it square ratio..."
                            className="w-full h-32 bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-purple-500 outline-none resize-none"
                        />
                    </div>
                    
                    <Button 
                        onClick={handleGenerate} 
                        isLoading={loading} 
                        disabled={!prompt}
                        className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 border-none shadow-purple-900/50"
                    >
                        Generate with Gemini
                    </Button>
                </div>
            </div>

             <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700">
                <div className="flex justify-between items-center mb-4">
                     <h3 className="font-bold text-white">AI Analysis</h3>
                     <button onClick={handleAnalysis} disabled={analyzing} className="text-xs text-purple-400 hover:text-purple-300 underline">
                        {analyzing ? 'Analyzing...' : 'Run Analysis'}
                     </button>
                </div>
                {analysis ? (
                    <div className="text-xs text-slate-300 whitespace-pre-wrap leading-relaxed bg-slate-900 p-3 rounded-lg border border-slate-800">
                        {analysis}
                    </div>
                ) : (
                    <p className="text-xs text-slate-500 italic">
                        Ask Gemini to suggest the best crop or aspect ratio for this image.
                    </p>
                )}
             </div>

             <Button variant="ghost" onClick={onReset} className="w-full">
                Upload New Image
             </Button>
        </div>

        {/* Preview Area */}
        <div className="w-full lg:w-2/3 flex flex-col gap-4">
             <div className="flex-1 bg-slate-900/50 rounded-2xl border border-slate-800 flex flex-col items-center justify-center p-6 min-h-[500px] relative">
                {!resultImage ? (
                    <div className="relative group">
                        <img 
                            src={initialImage.dataUrl} 
                            alt="Original" 
                            className="max-w-full max-h-[60vh] object-contain rounded-lg opacity-80"
                        />
                        <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg">
                            <span className="text-white font-medium">Original Image</span>
                        </div>
                    </div>
                ) : (
                    <div className="relative flex flex-col items-center animate-fade-in-up">
                         <img 
                            src={resultImage} 
                            alt="Generated Result" 
                            className="max-w-full max-h-[60vh] object-contain rounded-lg shadow-2xl shadow-purple-900/20"
                        />
                        <div className="mt-6 flex items-center gap-4">
                            <Button onClick={handleDownload} variant="primary" className="bg-green-600 hover:bg-green-500">
                                Download Result
                            </Button>
                            <span className="text-xs text-slate-500">
                                Generated images are usually 1024x1024
                            </span>
                        </div>
                    </div>
                )}

                {loading && (
                    <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm z-20 flex flex-col items-center justify-center rounded-2xl">
                         <div className="w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-full animate-spin mb-4"></div>
                         <p className="text-purple-300 animate-pulse">Dreaming up your new image...</p>
                    </div>
                )}
             </div>
        </div>
    </div>
  );
};