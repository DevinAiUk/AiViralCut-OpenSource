import type { AssetLicense } from '../08-cache-licenses/types';

export interface SfxAsset {
  id: string;
  title: string;
  type: 'sfx';
  category: string;
  url: string;
  duration: number;
  license: AssetLicense;
  tags: string[];
  commercialRightsPaidTier?: boolean;
}
