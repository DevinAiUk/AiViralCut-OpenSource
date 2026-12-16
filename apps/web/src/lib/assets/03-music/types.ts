import type { AssetLicense } from '../08-cache-licenses/types';

export interface MusicAsset {
  id: string;
  title: string;
  type: 'music';
  category: string;
  url: string;
  duration: number;
  license: AssetLicense;
  tags: string[];
  bpm?: number;
  commercialRightsPaidTier?: boolean;
}
