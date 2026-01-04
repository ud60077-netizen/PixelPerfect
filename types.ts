export interface ProcessedImage {
  name: string;
  dataUrl: string;
  width: number;
  height: number;
  size: number; // in bytes
  type: string;
}

export interface ResizeOptions {
  width: number;
  height: number;
  maintainAspectRatio: boolean;
  quality: number; // 0 to 100
  format: 'image/jpeg' | 'image/png' | 'image/webp';
}

export enum AppMode {
  UPLOAD = 'UPLOAD',
  STANDARD_RESIZE = 'STANDARD_RESIZE',
  AI_EDIT = 'AI_EDIT'
}