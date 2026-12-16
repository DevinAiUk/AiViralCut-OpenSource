import type { AssetLicense } from '../08-cache-licenses/types';

export interface StockVideoAsset {
  id: string;
  title: string;
  type: 'video';
  category: string;
  url: string;
  thumbnailUrl: string;
  duration: number;
  dimensions: { width: number; height: number };
  license: AssetLicense;
  tags: string[];
  aiGenerated?: boolean;
}
