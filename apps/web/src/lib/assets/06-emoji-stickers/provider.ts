import type { StickerAsset } from './types';

// Permissive Noto Emoji & OpenMoji SVG icons (strictly no proprietary Apple/Google art)
export const STOCK_STICKERS: StickerAsset[] = [
  {
    id: 'stk-rocket',
    title: 'Rocket Ship 🚀',
    type: 'sticker',
    category: 'Viral Emojis',
    url: 'https://openmoji.org/data/color/svg/1F680.svg',
    thumbnailUrl: 'https://openmoji.org/data/color/svg/1F680.svg',
    tags: ['rocket', 'launch', 'viral', 'growth', 'crypto', 'to-the-moon'],
    license: {
      type: 'OpenMoji',
      commercialUse: true,
      attributionRequired: false,
      details: 'OpenMoji CC BY-SA 4.0 permissive vector license.',
      sourceUrl: 'https://openmoji.org'
    }
  },
  {
    id: 'stk-fire',
    title: 'Fire Flame 🔥',
    type: 'sticker',
    category: 'Viral Emojis',
    url: 'https://openmoji.org/data/color/svg/1F525.svg',
    thumbnailUrl: 'https://openmoji.org/data/color/svg/1F525.svg',
    tags: ['fire', 'lit', 'flame', 'hot', 'viral', 'trending'],
    license: {
      type: 'OpenMoji',
      commercialUse: true,
      attributionRequired: false,
      details: 'OpenMoji permissive vector license.',
      sourceUrl: 'https://openmoji.org'
    }
  },
  {
    id: 'stk-money-bag',
    title: 'Money Bag 💰',
    type: 'sticker',
    category: 'Viral Emojis',
    url: 'https://openmoji.org/data/color/svg/1F4B0.svg',
    thumbnailUrl: 'https://openmoji.org/data/color/svg/1F4B0.svg',
    tags: ['money', 'rich', 'bag', 'wealth', 'profit', 'cash'],
    license: {
      type: 'OpenMoji',
      commercialUse: true,
      attributionRequired: false,
      details: 'OpenMoji permissive vector license.',
      sourceUrl: 'https://openmoji.org'
    }
  },
  {
    id: 'stk-mind-blown',
    title: 'Exploding Head 🤯',
    type: 'sticker',
    category: 'Viral Emojis',
    url: 'https://openmoji.org/data/color/svg/1F92F.svg',
    thumbnailUrl: 'https://openmoji.org/data/color/svg/1F92F.svg',
    tags: ['mind-blown', 'shock', 'crazy', 'reaction', 'insane'],
    license: {
      type: 'OpenMoji',
      commercialUse: true,
      attributionRequired: false,
      details: 'OpenMoji permissive vector license.',
      sourceUrl: 'https://openmoji.org'
    }
  },
  {
    id: 'stk-lightning',
    title: 'Electric Lightning ⚡',
    type: 'sticker',
    category: 'Accents',
    url: 'https://openmoji.org/data/color/svg/26A1.svg',
    thumbnailUrl: 'https://openmoji.org/data/color/svg/26A1.svg',
    tags: ['lightning', 'fast', 'electric', 'power', 'accent'],
    license: {
      type: 'OpenMoji',
      commercialUse: true,
      attributionRequired: false,
      details: 'OpenMoji permissive vector license.',
      sourceUrl: 'https://openmoji.org'
    }
  }
];

export class EmojiStickerProvider {
  public getStickers(search?: string): StickerAsset[] {
    if (!search) return STOCK_STICKERS;
    const q = search.toLowerCase();
    return STOCK_STICKERS.filter((s) => s.title.toLowerCase().includes(q) || s.tags.some((t) => t.includes(q)));
  }
}

export const emojiStickerProvider = new EmojiStickerProvider();
