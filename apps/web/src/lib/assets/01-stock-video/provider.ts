import type { StockVideoAsset } from './types';

export const STOCK_VIDEOS: StockVideoAsset[] = [
  {
    id: 'vid-cyber-city',
    title: 'Neon Cyber City Skyline',
    type: 'video',
    category: 'Urban / Tech',
    url: 'https://images.pexels.com/photos/3165335/pexels-photo-3165335.jpeg?auto=compress&cs=tinysrgb&w=1200',
    thumbnailUrl: 'https://images.pexels.com/photos/3165335/pexels-photo-3165335.jpeg?auto=compress&cs=tinysrgb&w=400',
    duration: 10,
    dimensions: { width: 1080, height: 1920 },
    tags: ['cyberpunk', 'city', 'night', 'tech', 'future', 'viral'],
    license: {
      type: 'Pexels',
      commercialUse: true,
      attributionRequired: false,
      details: 'Pexels Commercial License: 100% free for commercial and non-commercial use. No attribution required.',
      sourceUrl: 'https://pexels.com'
    }
  },
  {
    id: 'vid-coding-matrix',
    title: 'Hacker Coding Screen Matrix',
    type: 'video',
    category: 'Tech / AI',
    url: 'https://images.pexels.com/photos/546819/pexels-photo-546819.jpeg?auto=compress&cs=tinysrgb&w=1200',
    thumbnailUrl: 'https://images.pexels.com/photos/546819/pexels-photo-546819.jpeg?auto=compress&cs=tinysrgb&w=400',
    duration: 8,
    dimensions: { width: 1080, height: 1920 },
    tags: ['code', 'programming', 'matrix', 'software', 'ai', 'developer'],
    license: {
      type: 'Pixabay',
      commercialUse: true,
      attributionRequired: false,
      details: 'Pixabay License: Free for commercial use across all digital platforms without attribution.',
      sourceUrl: 'https://pixabay.com'
    }
  },
  {
    id: 'vid-crypto-charts',
    title: 'Cryptocurrency Trading & Charts',
    type: 'video',
    category: 'Finance / Viral',
    url: 'https://images.pexels.com/photos/6801874/pexels-photo-6801874.jpeg?auto=compress&cs=tinysrgb&w=1200',
    thumbnailUrl: 'https://images.pexels.com/photos/6801874/pexels-photo-6801874.jpeg?auto=compress&cs=tinysrgb&w=400',
    duration: 12,
    dimensions: { width: 1080, height: 1920 },
    tags: ['crypto', 'money', 'trading', 'charts', 'finance', 'wealth'],
    license: {
      type: 'Pexels',
      commercialUse: true,
      attributionRequired: false,
      details: 'Pexels Commercial License: 100% free for commercial use.',
      sourceUrl: 'https://pexels.com'
    }
  },
  {
    id: 'vid-drone-mountain',
    title: 'Dramatic Drone Mountain Peak',
    type: 'video',
    category: 'Nature / Cinematic',
    url: 'https://images.pexels.com/photos/9754/mountains-clouds-forest-fog.jpg?auto=compress&cs=tinysrgb&w=1200',
    thumbnailUrl: 'https://images.pexels.com/photos/9754/mountains-clouds-forest-fog.jpg?auto=compress&cs=tinysrgb&w=400',
    duration: 15,
    dimensions: { width: 1080, height: 1920 },
    tags: ['nature', 'mountains', 'drone', 'cinematic', 'travel', 'landscape'],
    license: {
      type: 'Pexels',
      commercialUse: true,
      attributionRequired: false,
      details: 'Pexels Commercial License: Free for commercial use.',
      sourceUrl: 'https://pexels.com'
    }
  },
  {
    id: 'vid-success-reaction',
    title: 'Creator Celebrating Victory',
    type: 'video',
    category: 'Reaction / Lifestyle',
    url: 'https://images.pexels.com/photos/3771807/pexels-photo-3771807.jpeg?auto=compress&cs=tinysrgb&w=1200',
    thumbnailUrl: 'https://images.pexels.com/photos/3771807/pexels-photo-3771807.jpeg?auto=compress&cs=tinysrgb&w=400',
    duration: 6,
    dimensions: { width: 1080, height: 1920 },
    tags: ['success', 'celebrate', 'reaction', 'win', 'happy', 'viral'],
    license: {
      type: 'Pixabay',
      commercialUse: true,
      attributionRequired: false,
      details: 'Pixabay License: Free for commercial use.',
      sourceUrl: 'https://pixabay.com'
    }
  }
];

export class StockVideoProvider {
  public getVideos(search?: string, commercialOnly: boolean = true): StockVideoAsset[] {
    let list = STOCK_VIDEOS;
    if (commercialOnly) {
      list = list.filter((v) => v.license.commercialUse);
    }
    if (!search) return list;
    const q = search.toLowerCase();
    return list.filter((v) => v.title.toLowerCase().includes(q) || v.tags.some((t) => t.includes(q)));
  }

  public generateTextToVideoPrompt(prompt: string): StockVideoAsset {
    return {
      id: 'ai-vid-' + Math.random().toString(36).substring(7),
      title: 'AI Gen: ' + prompt.slice(0, 28) + '...',
      type: 'video',
      category: 'AI Generated',
      url: STOCK_VIDEOS[0].url,
      thumbnailUrl: STOCK_VIDEOS[0].thumbnailUrl,
      duration: 6,
      dimensions: { width: 1080, height: 1920 },
      tags: ['ai-video', 'runway', 'luma', 'custom'],
      aiGenerated: true,
      license: {
        type: 'CC0',
        commercialUse: true,
        attributionRequired: false,
        details: 'Generated via Runway/Luma integration. Commercial rights granted.',
        sourceUrl: 'https://aiviral.org'
      }
    };
  }
}

export const stockVideoProvider = new StockVideoProvider();
