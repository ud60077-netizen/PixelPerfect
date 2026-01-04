import { ProcessedImage, ResizeOptions } from '../types';

export const fileToDataUrl = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => resolve(e.target?.result as string);
    reader.onerror = (e) => reject(e);
    reader.readAsDataURL(file);
  });
};

export const getImageDimensions = (dataUrl: string): Promise<{ width: number; height: number }> => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve({ width: img.width, height: img.height });
    img.onerror = (e) => reject(e);
    img.src = dataUrl;
  });
};

export const resizeImage = async (
  originalDataUrl: string,
  options: ResizeOptions
): Promise<ProcessedImage> => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = options.width;
      canvas.height = options.height;
      const ctx = canvas.getContext('2d');
      
      if (!ctx) {
        reject(new Error('Could not get canvas context'));
        return;
      }

      // Smooth resizing
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      
      ctx.drawImage(img, 0, 0, options.width, options.height);

      const newDataUrl = canvas.toDataURL(options.format, options.quality / 100);
      
      // Calculate generic size approx based on base64 length
      // Base64 is approx 1.33x larger than binary
      const stringLength = newDataUrl.length - `data:${options.format};base64,`.length;
      const sizeInBytes = 4 * Math.ceil((stringLength / 3)) * 0.5624896334383812;

      resolve({
        name: 'resized_image', // Caller handles naming
        dataUrl: newDataUrl,
        width: options.width,
        height: options.height,
        size: Math.floor(sizeInBytes),
        type: options.format
      });
    };
    img.onerror = reject;
    img.src = originalDataUrl;
  });
};

export const formatBytes = (bytes: number, decimals = 2) => {
  if (!+bytes) return '0 Bytes';
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(dm))} ${sizes[i]}`;
};