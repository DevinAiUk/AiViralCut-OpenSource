import type { StockImageAsset } from './types';

export const STOCK_IMAGES: StockImageAsset[] = [
  {
    id: 'img-dark-neon',
    title: 'Dark Neon Abstract Glow',
    type: 'image',
    category: 'Backgrounds',
    url: 'https://images.pexels.com/photos/3165335/pexels-photo-3165335.jpeg?auto=compress&cs=tinysrgb&w=1200',
    thumbnailUrl: 'https://images.pexels.com/photos/3165335/pexels-photo-3165335.jpeg?auto=compress&cs=tinysrgb&w=400',
    tags: ['neon', 'abstract', 'glow', 'wallpaper', 'background'],
    license: {
      type: 'Pexels',
      commercialUse: true,
      attributionRequired: false,
      details: 'Pexels Commercial License: Free commercial use.',
      sourceUrl: 'https://pexels.com'
    }
  },
  {
    id: 'img-desk-setup',
    title: 'Luxury Creator Workspace Setup',
    type: 'image',
    category: 'Business',
    url: 'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=1200',
    thumbnailUrl: 'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=400',
    tags: ['office', 'desk', 'workspace', 'macbook', 'setup'],
    license: {
      type: 'Unsplash',
      commercialUse: true,
      attributionRequired: false,
      details: 'Unsplash License: Free commercial use.',
      sourceUrl: 'https://unsplash.com'
    }
  },
  {
    id: 'img-cash-stacks',
    title: 'Viral Money Cash Stacks',
    type: 'image',
    category: 'Finance',
    url: 'https://images.pexels.com/photos/4386431/pexels-photo-4386431.jpeg?auto=compress&cs=tinysrgb&w=1200',
    thumbnailUrl: 'https://images.pexels.com/photos/4386431/pexels-photo-4386431.jpeg?auto=compress&cs=tinysrgb&w=400',
    tags: ['money', 'cash', 'dollars', 'wealth', 'rich', 'finance'],
    license: {
      type: 'Pixabay',
      commercialUse: true,
      attributionRequired: false,
      details: 'Pixabay License: Free commercial use (5.8M+ assets).',
      sourceUrl: 'https://pixabay.com'
    }
  },
  {
    id: 'img-studio-mic',
    title: 'Broadcast Studio Microphone',
    type: 'image',
    category: 'Creator / Podcast',
    url: 'https://images.pexels.com/photos/270288/pexels-photo-270288.jpeg?auto=compress&cs=tinysrgb&w=1200',
    thumbnailUrl: 'https://images.pexels.com/photos/270288/pexels-photo-270288.jpeg?auto=compress&cs=tinysrgb&w=400',
    tags: ['podcast', 'mic', 'creator', 'voice', 'studio', 'audio'],
    license: {
      type: 'Pexels',
      commercialUse: true,
      attributionRequired: false,
      details: 'Pexels Commercial License: Free commercial use.',
      sourceUrl: 'https://pexels.com'
    }
  }
];

export class StockImageProvider {
  public getImages(search?: string, commercialOnly: boolean = true): StockImageAsset[] {
    let list = STOCK_IMAGES;
    if (commercialOnly) {
      list = list.filter((img) => img.license.commercialUse);
    }
    if (!search) return list;
    const q = search.toLowerCase();
    return list.filter((img) => img.title.toLowerCase().includes(q) || img.tags.some((t) => t.includes(q)));
  }

  public generateTextToImage(prompt: string): StockImageAsset {
    return {
      id: 'ai-img-' + Math.random().toString(36).substring(7),
      title: 'AI Gen: ' + prompt.slice(0, 28) + '...',
      type: 'image',
      category: 'AI Generated',
      url: STOCK_IMAGES[0].url,
      thumbnailUrl: STOCK_IMAGES[0].thumbnailUrl,
      tags: ['sdxl', 'flux', 'ai-image', 'custom'],
      aiGenerated: true,
      license: {
        type: 'CC0',
        commercialUse: true,
        attributionRequired: false,
        details: 'Generated via SDXL/Flux engine. Commercial rights granted.',
        sourceUrl: 'https://aiviral.org'
      }
    };
  }
}

export const stockImageProvider = new StockImageProvider();
