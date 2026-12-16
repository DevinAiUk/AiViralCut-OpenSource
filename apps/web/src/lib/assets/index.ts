import { stockVideoProvider } from './01-stock-video';
import { stockImageProvider } from './02-stock-images';
import { musicProvider } from './03-music';
import { sfxProvider } from './04-sfx';
import { voiceProvider } from './05-voice-vo';
import { emojiStickerProvider } from './06-emoji-stickers';
import { fxLutProvider } from './07-fx-luts';
import { cacheStore, downloadLicenseManifest, buildProjectLicenseManifest } from './08-cache-licenses';

export * from './01-stock-video';
export * from './02-stock-images';
export * from './03-music';
export * from './04-sfx';
export * from './05-voice-vo';
export * from './06-emoji-stickers';
export * from './07-fx-luts';
export * from './08-cache-licenses';

export interface CaptionStylePreset {
  id: string;
  name: string;
  tagline?: string;
  thumbnail?: string;
  fontFamily: string;
  color: string;
  highlightColor: string;
  highlightBg: string;
  textTransform: 'uppercase' | 'none';
  strokeWidth: string;
  previewText: string;
  features?: string[];
}

export const CAPTION_STYLES: CaptionStylePreset[] = [
  {
    id: 'hormozi',
    name: 'Hormozi Style',
    tagline: 'Bold uppercase, 120% scale punch, neon yellow highlight & contrast shadow',
    thumbnail: '/assets/presets/hormozi.jpg',
    fontFamily: 'Montserrat, sans-serif',
    color: '#ffffff',
    highlightColor: '#facc15',
    highlightBg: 'rgba(0, 0, 0, 0.95)',
    textTransform: 'uppercase',
    strokeWidth: '0 4px 14px rgba(0,0,0,0.95), 0 0 6px rgba(0,0,0,0.9)',
    previewText: 'HOW TO SCALE TO $10,000/MO',
    features: ['120% Scale Punch', 'Neon Yellow Highlight', 'Heavy Contrast Shadow']
  },
  {
    id: 'mrbeast',
    name: 'MrBeast Style',
    tagline: 'Dynamic stroke outline, pop-in bounce scale & rotating emoji insertion',
    thumbnail: '/assets/presets/mrbeast.jpg',
    fontFamily: 'Impact, sans-serif',
    color: '#ffffff',
    highlightColor: '#38bdf8',
    highlightBg: 'rgba(0, 0, 0, 0.85)',
    textTransform: 'uppercase',
    strokeWidth: '4px #000000',
    previewText: 'I GAVE AWAY $1,000,000! 💰',
    features: ['Dynamic Stroke Outline', 'Pop-in Bounce', 'Rotating Emoji Badges']
  },
  {
    id: 'karaoke',
    name: 'Karaoke Flow',
    tagline: 'Smooth horizontal gradient wipe across the active word as speech progresses',
    thumbnail: '/assets/presets/karaoke.jpg',
    fontFamily: 'Inter, sans-serif',
    color: 'rgba(255, 255, 255, 0.75)',
    highlightColor: '#00f2fe',
    highlightBg: 'transparent',
    textTransform: 'none',
    strokeWidth: '0 0 16px rgba(0, 242, 254, 0.65)',
    previewText: 'The secret algorithm hack that works',
    features: ['Real-time Gradient Wipe', 'Electric Cyan Glow', 'Syllable Tracking']
  },
  {
    id: 'clean',
    name: 'Clean Subtitle',
    tagline: 'Minimalist frosted glass pill background for aesthetic talking-head reels',
    thumbnail: '/assets/presets/clean.jpg',
    fontFamily: 'Inter, sans-serif',
    color: 'rgba(255, 255, 255, 0.65)',
    highlightColor: '#ffffff',
    highlightBg: 'rgba(0, 0, 0, 0.65)',
    textTransform: 'none',
    strokeWidth: 'none',
    previewText: 'Systems that elevate your content automatically',
    features: ['Frosted Glass Pill', 'Luxury Minimalist Feel', 'Aesthetic Reels']
  }
];

// Unified In-App Asset Hub Broker Singleton
class AssetHubBroker {
  public getVideos(search?: string, commercialOnly: boolean = true) {
    return stockVideoProvider.getVideos(search, commercialOnly);
  }

  public getImages(search?: string, commercialOnly: boolean = true) {
    return stockImageProvider.getImages(search, commercialOnly);
  }

  public getMusic(search?: string, commercialOnly: boolean = true) {
    return musicProvider.getTracks(search, commercialOnly);
  }

  public getSfx(search?: string, commercialOnly: boolean = true) {
    return sfxProvider.getSfx(search, commercialOnly);
  }

  public getVoices() {
    return voiceProvider.getVoices();
  }

  public getStickers(search?: string) {
    return emojiStickerProvider.getStickers(search);
  }

  public getLuts() {
    return fxLutProvider.getLuts();
  }

  public findBRollByKeyword(keyword: string) {
    const list = stockVideoProvider.getVideos(keyword, true);
    return list.length > 0 ? list[0] : stockVideoProvider.getVideos()[0];
  }

  public downloadManifest(
    format: 'json' | 'csv',
    clips: Array<{ id: string; mediaId: string; track: string }>,
    media: Array<{ id: string; name: string; url: string; type: string; licenseTag?: string }>
  ) {
    downloadLicenseManifest(format, clips, media);
  }
}

export const assetHub = new AssetHubBroker();
export const assetBroker = assetHub; // alias for backward compatibility
