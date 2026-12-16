export type LicenseModel = 
  | 'CC0' 
  | 'Pexels' 
  | 'Pixabay' 
  | 'Unsplash' 
  | 'OpenMoji' 
  | 'ElevenLabsFree' 
  | 'ElevenLabsCommercial' 
  | 'PublicDomain';

export interface AssetLicense {
  type: LicenseModel;
  commercialUse: boolean;
  attributionRequired: boolean;
  details: string;
  sourceUrl: string;
  attributionText?: string;
}

export interface LicenseManifestItem {
  assetId: string;
  title: string;
  mediaType: string;
  sourceProvider: string;
  licenseType: LicenseModel;
  commercialUseAllowed: boolean;
  attributionRequired: boolean;
  attributionText: string;
  sourceUrl: string;
  importedAt: string;
  cachePath: string;
}
