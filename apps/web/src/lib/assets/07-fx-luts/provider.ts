import type { LutPreset } from './types';

export const LUT_PRESETS: LutPreset[] = [
  {
    id: 'normal',
    name: 'Normal / Raw Balance',
    cssFilter: 'none',
    description: 'Natural raw color balance with neutral contrast.',
    previewColor: '#71717a',
    ffmpegFilter: 'null'
  },
  {
    id: 'teal-orange',
    name: 'Teal & Orange (Viral Blockbuster)',
    cssFilter: 'contrast(1.2) saturate(1.3) hue-rotate(-10deg) sepia(0.2)',
    description: 'Hollywood blockbuster look with vivid skin tones and teal shadows.',
    previewColor: '#0ea5e9',
    ffmpegFilter: 'eq=contrast=1.2:saturation=1.3,colorbalance=rs=-0.1:gs=0:bs=0.1'
  },
  {
    id: 'cyberpunk',
    name: 'Cyberpunk Neon 2077',
    cssFilter: 'contrast(1.4) saturate(1.8) hue-rotate(290deg) brightness(1.05)',
    description: 'Electric cyan and neon magenta futuristic palette.',
    previewColor: '#d946ef',
    ffmpegFilter: 'eq=contrast=1.4:saturation=1.8,hue=h=290'
  },
  {
    id: 'vhs-90s',
    name: '90s Retro Analog VHS',
    cssFilter: 'contrast(1.1) saturate(0.85) sepia(0.3) brightness(1.1)',
    description: 'Nostalgic analog camcorder tape wash with subtle warm fade.',
    previewColor: '#f59e0b',
    ffmpegFilter: 'curves=vintage,noise=c1s=8:allf=t'
  },
  {
    id: 'moody-cinematic',
    name: 'Moody Dark Cinema',
    cssFilter: 'contrast(1.3) brightness(0.88) saturate(0.9) sepia(0.15)',
    description: 'Dramatic shadows, crushed blacks, and subtle desaturation.',
    previewColor: '#334155',
    ffmpegFilter: 'eq=contrast=1.3:brightness=-0.12:saturation=0.9'
  },
  {
    id: 'warm-vintage',
    name: 'Golden Hour Sunset Glow',
    cssFilter: 'sepia(0.35) contrast(1.1) brightness(1.05) saturate(1.2)',
    description: 'Warm amber glow for travel and outdoor reels.',
    previewColor: '#f97316',
    ffmpegFilter: 'colorbalance=rs=0.15:gs=0.05:bs=-0.1'
  },
  {
    id: 'bw-noir',
    name: 'Film Noir High Contrast',
    cssFilter: 'grayscale(1) contrast(1.5) brightness(0.95)',
    description: 'Punchy monochrome street photography aesthetic.',
    previewColor: '#18181b',
    ffmpegFilter: 'hue=s=0,eq=contrast=1.5'
  },
  {
    id: 'tokyo-neon',
    name: 'Tokyo Neon Nightlife',
    cssFilter: 'contrast(1.25) saturate(1.6) hue-rotate(180deg)',
    description: 'Cool blue shadows with hot pink highlights.',
    previewColor: '#3b82f6',
    ffmpegFilter: 'hue=h=180,eq=contrast=1.25:saturation=1.6'
  },
  {
    id: 'kodak-chrome',
    name: 'Vintage Kodak 35mm Emulsion',
    cssFilter: 'contrast(1.15) saturate(1.1) sepia(0.25) hue-rotate(5deg)',
    description: 'Timeless retro analog film color science.',
    previewColor: '#eab308',
    ffmpegFilter: 'curves=film'
  },
  {
    id: 'clean-podcast',
    name: 'Studio Crisp Portrait',
    cssFilter: 'contrast(1.08) saturate(1.05) brightness(1.02)',
    description: 'Clean, accurate natural skin tone enhancement.',
    previewColor: '#10b981',
    ffmpegFilter: 'eq=contrast=1.08:saturation=1.05'
  },
  {
    id: 'hyper-pop',
    name: 'TikTok Hyper Pop Saturation',
    cssFilter: 'contrast(1.3) saturate(1.7) brightness(1.08)',
    description: 'Maximum viral saturation to stop feeds.',
    previewColor: '#ec4899',
    ffmpegFilter: 'eq=contrast=1.3:saturation=1.7:brightness=0.08'
  },
  {
    id: 'faded-indie',
    name: 'Indie Film Soft Pastel',
    cssFilter: 'contrast(0.9) brightness(1.12) saturate(0.8) sepia(0.1)',
    description: 'Dreamy low-contrast soft pastel wash.',
    previewColor: '#a855f7',
    ffmpegFilter: 'curves=lighter,eq=saturation=0.8'
  },
  {
    id: 'fuji-velvia',
    name: 'Fujifilm Velvia 50 Vibrant',
    cssFilter: 'contrast(1.25) saturate(1.4) brightness(1.02)',
    description: 'Ultra-vivid landscape greens and deep rich skies.',
    previewColor: '#059669',
    ffmpegFilter: 'eq=contrast=1.25:saturation=1.4'
  },
  {
    id: 'matrix-green',
    name: 'Matrix Digital Rain',
    cssFilter: 'contrast(1.3) hue-rotate(85deg) saturate(1.2) brightness(0.95)',
    description: 'Iconic sci-fi cyber-phosphor green grading.',
    previewColor: '#22c55e',
    ffmpegFilter: 'colorbalance=gs=0.25:rs=-0.1:bs=-0.1,eq=contrast=1.3'
  },
  {
    id: 'bleach-bypass',
    name: 'Bleach Bypass Grit',
    cssFilter: 'contrast(1.5) saturate(0.5) brightness(0.92)',
    description: 'Gritty silver halide retention for action and war scenes.',
    previewColor: '#64748b',
    ffmpegFilter: 'eq=contrast=1.5:saturation=0.5'
  },
  {
    id: 'blade-runner',
    name: 'Blade Runner 2049 Amber Dust',
    cssFilter: 'contrast(1.2) sepia(0.6) saturate(1.4) hue-rotate(-20deg)',
    description: 'Atmospheric dystopian orange haze and radioactive dust.',
    previewColor: '#d97706',
    ffmpegFilter: 'colorbalance=rs=0.3:gs=0.1:bs=-0.3,eq=contrast=1.2'
  },
  {
    id: 'arctic-frost',
    name: 'Nordic Arctic Frost',
    cssFilter: 'contrast(1.15) hue-rotate(195deg) brightness(1.05) saturate(0.85)',
    description: 'Chilly polar blue highlights and clean white snow.',
    previewColor: '#0284c7',
    ffmpegFilter: 'colorbalance=bs=0.2:rs=-0.1,eq=contrast=1.15'
  },
  {
    id: 'polaroid-sx70',
    name: 'Polaroid SX-70 Instant',
    cssFilter: 'contrast(1.05) brightness(1.15) saturate(0.9) sepia(0.25)',
    description: 'Soft vintage instant-print edges and nostalgic highlights.',
    previewColor: '#fbbf24',
    ffmpegFilter: 'curves=vintage'
  },
  {
    id: 'super-8',
    name: 'Super 8mm Warm Grain',
    cssFilter: 'contrast(1.22) saturate(1.15) sepia(0.4) brightness(1.04)',
    description: 'Warm, textured film stock reminiscent of 1970s home movies.',
    previewColor: '#b45309',
    ffmpegFilter: 'curves=film,noise=alls=10:allf=t'
  },
  {
    id: 'desert-mirage',
    name: 'Desert Mirage Heatwave',
    cssFilter: 'contrast(1.18) saturate(1.25) sepia(0.3) brightness(1.08)',
    description: 'Sun-scorched desert sand and shimmering heat vibes.',
    previewColor: '#e11d48',
    ffmpegFilter: 'colorbalance=rs=0.2:gs=0.08:bs=-0.15'
  },
  {
    id: 'emerald-glade',
    name: 'Emerald Rainforest Glade',
    cssFilter: 'contrast(1.1) saturate(1.3) hue-rotate(45deg) brightness(0.98)',
    description: 'Deep verdant forest greens with organic mist.',
    previewColor: '#15803d',
    ffmpegFilter: 'colorbalance=gs=0.2:bs=0.05,eq=contrast=1.1'
  },
  {
    id: 'crimson-noir',
    name: 'Crimson Noir Night',
    cssFilter: 'grayscale(0.7) contrast(1.4) sepia(0.3) hue-rotate(330deg)',
    description: 'Dark moody monochrome with dramatic red accents.',
    previewColor: '#991b1b',
    ffmpegFilter: 'eq=contrast=1.4,colorbalance=rs=0.2'
  },
  {
    id: 'retro-synthwave',
    name: '80s Synthwave Outrun',
    cssFilter: 'contrast(1.35) saturate(1.6) hue-rotate(260deg) brightness(1.02)',
    description: 'Magenta gridlines, purple horizon, and neon sunsets.',
    previewColor: '#c026d3',
    ffmpegFilter: 'hue=h=260,eq=contrast=1.35:saturation=1.6'
  },
  {
    id: 'minimal-bw',
    name: 'Minimal Clean Monochromatic',
    cssFilter: 'grayscale(1) contrast(1.1) brightness(1.02)',
    description: 'Smooth, balanced black-and-white without harsh crushed tones.',
    previewColor: '#52525b',
    ffmpegFilter: 'hue=s=0,eq=contrast=1.1'
  },
  {
    id: 'sunset-blvd',
    name: 'Sunset Boulevard Pastel',
    cssFilter: 'contrast(1.1) saturate(1.2) sepia(0.2) hue-rotate(350deg)',
    description: 'California golden afternoon dreaminess.',
    previewColor: '#f43f5e',
    ffmpegFilter: 'colorbalance=rs=0.15:gs=-0.05:bs=0.05'
  },
  {
    id: 'deep-ocean',
    name: 'Deep Pacific Trench Blue',
    cssFilter: 'contrast(1.2) hue-rotate(170deg) brightness(0.92) saturate(1.15)',
    description: 'Sublime underwater aquamarine depth.',
    previewColor: '#0369a1',
    ffmpegFilter: 'colorbalance=bs=0.25:gs=0.1:rs=-0.2'
  },
  {
    id: 'autumn-maple',
    name: 'Autumn Maple Crisp',
    cssFilter: 'contrast(1.15) saturate(1.3) sepia(0.25) hue-rotate(10deg)',
    description: 'Crisp October red and amber foliage.',
    previewColor: '#c2410c',
    ffmpegFilter: 'colorbalance=rs=0.2:gs=0.05:bs=-0.1'
  },
  {
    id: 'soft-mist',
    name: 'Morning Mist Dreamscape',
    cssFilter: 'contrast(0.88) brightness(1.15) saturate(0.85) sepia(0.08)',
    description: 'Gentle, glowing ethereal morning diffusion.',
    previewColor: '#94a3b8',
    ffmpegFilter: 'curves=lighter,eq=saturation=0.85'
  },
  {
    id: 'technicolor-3strip',
    name: '1950s Technicolor 3-Strip',
    cssFilter: 'contrast(1.3) saturate(1.5) brightness(1.02)',
    description: 'Classic Golden Age Hollywood saturated color fidelity.',
    previewColor: '#dc2626',
    ffmpegFilter: 'eq=contrast=1.3:saturation=1.5'
  },
  {
    id: 'lavender-haze',
    name: 'Lavender Haze Aesthetic',
    cssFilter: 'contrast(1.08) hue-rotate(240deg) saturate(1.1) brightness(1.06)',
    description: 'Soft pastel purple wash for lifestyle and music reels.',
    previewColor: '#8b5cf6',
    ffmpegFilter: 'colorbalance=bs=0.15:rs=0.1,eq=contrast=1.08'
  },
  {
    id: 'fincher-green',
    name: 'Fincher Cold Clinical Green',
    cssFilter: 'contrast(1.3) hue-rotate(60deg) saturate(0.9) brightness(0.92)',
    description: 'Subtle sickly yellow-green tint for thrillers and crime.',
    previewColor: '#4d7c0f',
    ffmpegFilter: 'colorbalance=gs=0.15:rs=0.05:bs=-0.1,eq=contrast=1.3'
  },
  {
    id: 'gold-lux',
    name: 'Luxury Champagne Gold',
    cssFilter: 'contrast(1.18) sepia(0.38) saturate(1.15) brightness(1.06)',
    description: 'Polished high-end commercial aesthetic for luxury and jewelry.',
    previewColor: '#ca8a04',
    ffmpegFilter: 'colorbalance=rs=0.18:gs=0.1:bs=-0.08'
  },
  {
    id: 'street-urban',
    name: 'Urban Gritty Asphalt',
    cssFilter: 'contrast(1.35) saturate(0.82) brightness(0.96)',
    description: 'High micro-contrast street culture and skateboard footage.',
    previewColor: '#3f3f46',
    ffmpegFilter: 'eq=contrast=1.35:saturation=0.82'
  },
  {
    id: 'solar-flare',
    name: 'Solar Flare Overglow',
    cssFilter: 'contrast(1.12) brightness(1.2) saturate(1.25) sepia(0.18)',
    description: 'High-key summer beach energy with blooming highlights.',
    previewColor: '#facc15',
    ffmpegFilter: 'eq=contrast=1.12:brightness=0.12:saturation=1.25'
  },
  {
    id: 'gothic-shadows',
    name: 'Gothic Deep Shadows',
    cssFilter: 'contrast(1.45) brightness(0.82) saturate(0.7) sepia(0.2)',
    description: 'Heavy atmospheric shadows with vintage cold tint.',
    previewColor: '#1e1b4b',
    ffmpegFilter: 'eq=contrast=1.45:brightness=-0.18:saturation=0.7'
  },
  {
    id: 'vivid-travel',
    name: 'National Geographic Travel Pop',
    cssFilter: 'contrast(1.2) saturate(1.4) brightness(1.04)',
    description: 'Punchy primary colors for travel documentaries and vlogs.',
    previewColor: '#0284c7',
    ffmpegFilter: 'eq=contrast=1.2:saturation=1.4:brightness=0.04'
  }
];

export class FxLutProvider {
  public getLuts(): LutPreset[] {
    return LUT_PRESETS;
  }
}

export const fxLutProvider = new FxLutProvider();
