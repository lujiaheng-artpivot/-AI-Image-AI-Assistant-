export enum AppStatus {
  IDLE = 'IDLE',
  ANALYZING = 'ANALYZING',
  COMPLETE = 'COMPLETE',
  ERROR = 'ERROR'
}

export interface AnalysisResult {
  markdown: string;
}

export interface ImageFile {
  file: File;
  previewUrl: string;
  base64: string;
}
