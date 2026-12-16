export interface LutPreset {
  id: string;
  name: string;
  cssFilter: string;
  description: string;
  previewColor: string;
  ffmpegFilter: string;
  isProPreset?: boolean;
}
