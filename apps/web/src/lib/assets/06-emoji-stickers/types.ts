import type { AssetLicense } from '../08-cache-licenses/types';

export interface StickerAsset {
  id: string;
  title: string;
  type: 'sticker';
  category: string;
  url: string;
  thumbnailUrl: string;
  license: AssetLicense;
  tags: string[];
}
