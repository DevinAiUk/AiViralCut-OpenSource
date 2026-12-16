import type { AssetLicense } from '../08-cache-licenses/types';

export interface StockImageAsset {
  id: string;
  title: string;
  type: 'image';
  category: string;
  url: string;
  thumbnailUrl: string;
  license: AssetLicense;
  tags: string[];
  aiGenerated?: boolean;
}
