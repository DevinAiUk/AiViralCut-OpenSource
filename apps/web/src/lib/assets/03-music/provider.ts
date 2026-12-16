import type { MusicAsset } from './types';

export const STOCK_MUSIC: MusicAsset[] = [
  {
    id: 'mus-lofi-beat',
    title: 'Lofi Chill Study Beat Loop',
    type: 'music',
    category: 'Lofi / Relaxed',
    url: '/audio/lofi.wav',
    duration: 8,
    bpm: 82,
    tags: ['lofi', 'chill', 'aesthetic', 'ambient', 'study', 'relax'],
    license: {
      type: 'Pixabay',
      commercialUse: true,
      attributionRequired: false,
      details: 'Pixabay Music License: Free for commercial use across social channels.',
      sourceUrl: 'https://pixabay.com/music'
    }
  },
  {
    id: 'mus-phonk-drift',
    title: 'Viral Phonk High Energy Drift',
    type: 'music',
    category: 'Phonk / High Energy',
    url: '/audio/phonk.wav',
    duration: 6,
    bpm: 130,
    tags: ['phonk', 'gym', 'drift', 'workout', 'energy', 'tiktok', 'viral'],
    license: {
      type: 'Pixabay',
      commercialUse: true,
      attributionRequired: false,
      details: 'Pixabay Music License: Free for commercial use.',
      sourceUrl: 'https://pixabay.com/music'
    }
  },
  {
    id: 'mus-podcast-ambient',
    title: 'Podcast Narration Ambient Bed',
    type: 'music',
    category: 'Cinematic / Narration',
    url: '/audio/lofi.wav',
    duration: 8,
    bpm: 75,
    tags: ['ambient', 'story', 'narration', 'podcast', 'documentary'],
    license: {
      type: 'Pixabay',
      commercialUse: true,
      attributionRequired: false,
      details: 'Free for commercial monetization.',
      sourceUrl: 'https://pixabay.com/music'
    }
  },
  {
    id: 'mus-tech-vlog',
    title: 'Upbeat Tech Vlog Summer Groove',
    type: 'music',
    category: 'Upbeat / Vlog',
    url: '/audio/phonk.wav',
    duration: 6,
    bpm: 120,
    tags: ['vlog', 'happy', 'fun', 'intro', 'tech', 'summer'],
    license: {
      type: 'Pixabay',
      commercialUse: true,
      attributionRequired: false,
      details: 'Free commercial use.',
      sourceUrl: 'https://pixabay.com/music'
    }
  }
];

export class MusicProvider {
  public getTracks(search?: string, commercialOnly: boolean = true): MusicAsset[] {
    let list = STOCK_MUSIC;
    if (commercialOnly) {
      list = list.filter((m) => m.license.commercialUse);
    }
    if (!search) return list;
    const q = search.toLowerCase();
    return list.filter((m) => m.title.toLowerCase().includes(q) || m.tags.some((t) => t.includes(q)));
  }
}

export const musicProvider = new MusicProvider();
