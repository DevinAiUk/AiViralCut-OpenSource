import type { SfxAsset } from './types';

export const STOCK_SFX: SfxAsset[] = [
  {
    id: 'sfx-whoosh',
    title: 'Cinematic Whoosh Transition',
    type: 'sfx',
    category: 'Transitions',
    url: '/audio/whoosh.wav',
    duration: 1.2,
    tags: ['whoosh', 'swoosh', 'transition', 'fast', 'whip', 'swipe'],
    license: {
      type: 'CC0',
      commercialUse: true,
      attributionRequired: false,
      details: 'Public Domain / Free for commercial use.',
      sourceUrl: 'https://freesound.org'
    }
  },
  {
    id: 'sfx-cash',
    title: 'Cash Register Cha-Ching',
    type: 'sfx',
    category: 'Viral Hooks',
    url: '/audio/cash.wav',
    duration: 1.5,
    tags: ['money', 'cash', 'cha-ching', 'sale', 'viral', 'profit'],
    license: {
      type: 'Pixabay',
      commercialUse: true,
      attributionRequired: false,
      details: 'Pixabay Content License: Free commercial use.',
      sourceUrl: 'https://pixabay.com/sound-effects'
    }
  },
  {
    id: 'sfx-pop',
    title: 'Clean Text Pop & Bubble Click',
    type: 'sfx',
    category: 'UI / Accents',
    url: '/audio/pop.wav',
    duration: 0.3,
    tags: ['pop', 'bubble', 'click', 'text-pop', 'sticker', 'accent'],
    license: {
      type: 'CC0',
      commercialUse: true,
      attributionRequired: false,
      details: 'Public Domain / Free for commercial use.',
      sourceUrl: 'https://freesound.org'
    }
  },
  {
    id: 'sfx-bass-boom',
    title: 'Deep 808 Cinematic Bass Boom',
    type: 'sfx',
    category: 'Impacts',
    url: '/audio/bass.wav',
    duration: 3.0,
    tags: ['boom', 'bass', 'sub', 'impact', 'hit', 'dramatic', '808'],
    license: {
      type: 'Pixabay',
      commercialUse: true,
      attributionRequired: false,
      details: 'Pixabay Content License: Free commercial use.',
      sourceUrl: 'https://pixabay.com/sound-effects'
    }
  }
];

export class SfxProvider {
  public getSfx(search?: string, commercialOnly: boolean = true): SfxAsset[] {
    let list = STOCK_SFX;
    if (commercialOnly) {
      list = list.filter((s) => s.license.commercialUse);
    }
    if (!search) return list;
    const q = search.toLowerCase();
    return list.filter((s) => s.title.toLowerCase().includes(q) || s.tags.some((t) => t.includes(q)));
  }
}

export const sfxProvider = new SfxProvider();
