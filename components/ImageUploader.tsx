import React, { useCallback, useState } from 'react';
import { fileToDataUrl, getImageDimensions } from '../utils/imageUtils';
import { ProcessedImage } from '../types';

interface ImageUploaderProps {
  onImageSelected: (img: ProcessedImage) => void;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageSelected }) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleFile = async (file: File) => {
    if (!file.type.startsWith('image/')) {
      alert('Please upload an image file');
      return;
    }

    try {
      const dataUrl = await fileToDataUrl(file);
      const { width, height } = await getImageDimensions(dataUrl);

      onImageSelected({
        name: file.name,
        dataUrl,
        width,
        height,
        size: file.size,
        type: file.type
      });
    } catch (error) {
      console.error('Error processing image', error);
      alert('Failed to load image');
    }
  };

  const onDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const onDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  }, []);

  const onInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  return (
    <div
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onDrop={onDrop}
      className={`
        relative w-full max-w-2xl mx-auto h-80 rounded-2xl border-4 border-dashed transition-all duration-300 flex flex-col items-center justify-center p-8
        ${isDragging 
          ? 'border-primary-500 bg-primary-900/20' 
          : 'border-slate-700 bg-slate-800/50 hover:border-slate-500 hover:bg-slate-800'}
      `}
    >
      <input
        type="file"
        accept="image/*"
        onChange={onInputChange}
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
      />
      
      <div className="text-center pointer-events-none">
        <div className="mx-auto w-16 h-16 mb-4 rounded-full bg-slate-700 flex items-center justify-center text-primary-400">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
            <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
            </svg>
        </div>
        <h3 className="text-xl font-bold text-slate-100 mb-2">Upload an Image</h3>
        <p className="text-slate-400">Drag & Drop or Click to Browse</p>
        <p className="text-xs text-slate-500 mt-4">Supports PNG, JPG, WEBP up to 10MB</p>
      </div>
    </div>
  );
};