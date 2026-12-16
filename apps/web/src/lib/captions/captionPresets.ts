export type CaptionPresetId = 'hormozi' | 'mrbeast' | 'karaoke' | 'clean';

export interface CaptionPresetDefinition {
  id: CaptionPresetId;
  name: string;
  tagline: string;
  thumbnail: string;
  fontFamily: string;
  color: string;
  highlightColor: string;
  highlightBg: string;
  strokeWidth: string;
  textTransform: 'uppercase' | 'none';
  previewText: string;
  scalePunch: number; // e.g. 1.2 for Hormozi
  features: string[];
}

export const CAPTION_PRESETS: CaptionPresetDefinition[] = [
  {
    id: 'hormozi',
    name: 'Hormozi Viral Yellow',
    tagline: 'Bold uppercase, 120% scale punch, neon yellow highlight & contrast drop-shadow',
    thumbnail: '/assets/presets/hormozi.jpg',
    fontFamily: 'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    color: '#ffffff',
    highlightColor: '#facc15',
    highlightBg: 'rgba(0, 0, 0, 0.92)',
    strokeWidth: '0 4px 14px rgba(0,0,0,0.95), 0 0 6px rgba(0,0,0,0.9)',
    textTransform: 'uppercase',
    previewText: 'HOW TO SCALE TO $10,000/MO',
    scalePunch: 1.20,
    features: ['120% Word Scale Punch', 'Neon Yellow Accent', 'Ultra-Heavy Shadow']
  },
  {
    id: 'mrbeast',
    name: 'MrBeast Pop Comic',
    tagline: 'Dynamic thick stroke outline, pop-in bounce scale & rotating emoji injection',
    thumbnail: '/assets/presets/mrbeast.jpg',
    fontFamily: 'Impact, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    color: '#ffffff',
    highlightColor: '#38bdf8',
    highlightBg: 'rgba(0, 0, 0, 0.85)',
    strokeWidth: '0 0 0 rgba(0,0,0,0)', // Handled via -webkit-text-stroke
    textTransform: 'uppercase',
    previewText: 'I GAVE AWAY $1,000,000! 💰',
    scalePunch: 1.25,
    features: ['Dynamic Stroke Outline', 'Pop-in Bounce Animation', 'Rotating Emoji Badges']
  },
  {
    id: 'karaoke',
    name: 'Karaoke Flow Glow',
    tagline: 'Smooth horizontal gradient wipe across the current word as speech progresses',
    thumbnail: '/assets/presets/karaoke.jpg',
    fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    color: 'rgba(255, 255, 255, 0.75)',
    highlightColor: '#00f2fe',
    highlightBg: 'transparent',
    strokeWidth: '0 0 16px rgba(0, 242, 254, 0.65)',
    textTransform: 'none',
    previewText: 'The secret algorithm hack that works',
    scalePunch: 1.10,
    features: ['Real-time Gradient Wipe', 'Electric Cyan Glow', 'Smooth Syllable Tracking']
  },
  {
    id: 'clean',
    name: 'Clean Subtitle Pill',
    tagline: 'Minimalist frosted glass pill background for aesthetic talking-head reels',
    thumbnail: '/assets/presets/clean.jpg',
    fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    color: 'rgba(255, 255, 255, 0.65)',
    highlightColor: '#ffffff',
    highlightBg: 'rgba(0, 0, 0, 0.65)',
    strokeWidth: 'none',
    textTransform: 'none',
    previewText: 'Systems that elevate your content automatically',
    scalePunch: 1.05,
    features: ['Frosted Glass Pill', 'High-Readability Typography', 'Aesthetic Luxury Feel']
  }
];

// Contextual Emojis for MrBeast Pop Preset
export const EMOJI_KEYWORD_MAP: Record<string, string> = {
  money: '💰',
  dollar: '💵',
  cash: '💸',
  rich: '🤑',
  profit: '📈',
  scale: '🚀',
  stop: '🛑',
  wait: '✋',
  never: '🚫',
  fire: '🔥',
  hot: '🌶️',
  crazy: '🤯',
  insane: '⚡',
  secret: '🤫',
  hack: '🧠',
  trick: '✨',
  viral: '🚀',
  boost: '⚡',
  watch: '👀',
  look: '🔍',
  see: '👁️',
  100: '💯',
  best: '🏆',
  win: '🥇',
  free: '🎁',
  gift: '🎉',
  shock: '😱',
  omg: '😲',
  time: '⏱️',
  fast: '⚡',
  code: '💻',
  build: '🛠️'
};

export function getEmojiForWord(wordText: string): string | null {
  if (!wordText) return null;
  const clean = wordText.toLowerCase().replace(/[^a-z0-9]/g, '');
  
  if (EMOJI_KEYWORD_MAP[clean]) {
    return EMOJI_KEYWORD_MAP[clean];
  }

  // Substring match
  for (const [key, emoji] of Object.entries(EMOJI_KEYWORD_MAP)) {
    if (clean.includes(key)) {
      return emoji;
    }
  }

  return null;
}
