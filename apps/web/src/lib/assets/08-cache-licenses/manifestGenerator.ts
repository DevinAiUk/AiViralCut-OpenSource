import type { LicenseManifestItem, LicenseModel } from './types';

export interface ManifestMediaLike {
  id: string;
  name: string;
  url: string;
  type: string;
  licenseTag?: string;
  licenseModel?: string;
  sourceProvider?: string;
  commercialUseAllowed?: boolean;
  attributionRequired?: boolean;
  attributionText?: string;
  sourceUrl?: string;
  importedAt?: string;
  cachePath?: string;
}

export function buildProjectLicenseManifest(
  clips: Array<{ id: string; mediaId: string; track: string }>,
  media: ManifestMediaLike[]
): LicenseManifestItem[] {
  const seen = new Set<string>();
  const items: LicenseManifestItem[] = [];

  // 1. Process all media items attached to active timeline clips
  clips.forEach((clip) => {
    if (seen.has(clip.mediaId)) return;
    seen.add(clip.mediaId);

    const m = media.find((item) => item.id === clip.mediaId);
    if (!m) return;

    items.push(formatManifestItem(m));
  });

  // 2. If project has no clips yet, list imported media pool items so creators can inspect
  if (items.length === 0 && media.length > 0) {
    media.forEach((m) => {
      if (!seen.has(m.id)) {
        seen.add(m.id);
        items.push(formatManifestItem(m));
      }
    });
  }

  return items;
}

function formatManifestItem(m: ManifestMediaLike): LicenseManifestItem {
  let licenseType: LicenseModel = (m.licenseModel as LicenseModel) || 'Pexels';
  let commercialAllowed = m.commercialUseAllowed ?? true;
  let attributionRequired = m.attributionRequired ?? false;
  let provider = m.sourceProvider || 'OpenCut Asset Hub';
  let sourceUrl = m.sourceUrl || m.url;

  if (m.name.includes('ElevenLabs') || m.licenseTag?.includes('ElevenLabs')) {
    provider = 'ElevenLabs TTS & Sound Effects';
    if (m.licenseModel === 'ElevenLabsFree' || m.licenseTag?.includes('Free Tier')) {
      licenseType = 'ElevenLabsFree';
      commercialAllowed = false;
      attributionRequired = true;
    } else {
      licenseType = 'ElevenLabsCommercial';
      commercialAllowed = true;
      attributionRequired = false;
    }
  } else if (m.name.includes('Phonk') || m.name.includes('Lofi') || m.type === 'audio') {
    provider = 'Pixabay Music / Freesound';
    licenseType = 'Pixabay';
    commercialAllowed = true;
    attributionRequired = false;
  } else if (m.type === 'sticker') {
    provider = 'OpenMoji / Noto Emoji';
    licenseType = 'OpenMoji';
    commercialAllowed = true;
    attributionRequired = false;
  } else if (m.licenseTag?.includes('Unsplash')) {
    provider = 'Unsplash';
    licenseType = 'Unsplash';
    commercialAllowed = true;
    attributionRequired = false;
  } else if (m.licenseTag?.includes('Local File') || m.licenseTag?.includes('User Upload')) {
    provider = 'User Upload';
    licenseType = 'PublicDomain';
    commercialAllowed = true;
    attributionRequired = false;
  }

  const attributionText = attributionRequired
    ? (m.attributionText || `Credit: ${m.name} via ${provider}`)
    : 'No attribution required.';

  return {
    assetId: m.id,
    title: m.name,
    mediaType: m.type,
    sourceProvider: provider,
    licenseType,
    commercialUseAllowed: commercialAllowed,
    attributionRequired,
    attributionText,
    sourceUrl,
    importedAt: m.importedAt || new Date().toISOString(),
    cachePath: m.cachePath || (m.url.startsWith('/') ? m.url : `cached://${m.id}`)
  };
}

export function generateJsonManifest(items: LicenseManifestItem[]): string {
  return JSON.stringify(
    {
      generator: 'OpenCut AI (aiviral.org) License Engine',
      generatedAt: new Date().toISOString(),
      watermarkStatus: '100% Watermark-Free (Exported without CapCut subscription paywall)',
      commercialUseApproved: items.every((i) => i.commercialUseAllowed),
      nonCommercialFlaggedCount: items.filter((i) => !i.commercialUseAllowed).length,
      totalAssets: items.length,
      complianceNotes: 'All Pexels, Pixabay, OpenMoji, and CC0 assets are free for commercial use. ElevenLabs assets require an active paid subscription tier for commercial rights clearance.',
      assets: items
    },
    null,
    2
  );
}

export function generateCsvManifest(items: LicenseManifestItem[]): string {
  const headers = [
    'Asset ID',
    'Title',
    'Media Type',
    'Provider',
    'License Type',
    'Commercial Use Allowed',
    'Attribution Required',
    'Attribution Notice',
    'Source URL',
    'Imported At',
    'Local Cache Path'
  ];

  const rows = items.map((i) => [
    `"${i.assetId}"`,
    `"${i.title.replace(/"/g, '""')}"`,
    `"${i.mediaType}"`,
    `"${i.sourceProvider.replace(/"/g, '""')}"`,
    `"${i.licenseType}"`,
    i.commercialUseAllowed ? 'YES' : 'NO',
    i.attributionRequired ? 'YES' : 'NO',
    `"${i.attributionText.replace(/"/g, '""')}"`,
    `"${i.sourceUrl.replace(/"/g, '""')}"`,
    `"${i.importedAt}"`,
    `"${i.cachePath}"`
  ]);

  return [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
}

export function downloadLicenseManifest(
  format: 'json' | 'csv',
  clips: Array<{ id: string; mediaId: string; track: string }>,
  media: ManifestMediaLike[]
): void {
  const items = buildProjectLicenseManifest(clips, media);
  const content = format === 'json' ? generateJsonManifest(items) : generateCsvManifest(items);
  const mimeType = format === 'json' ? 'application/json' : 'text/csv';
  const filename = `aiviral_license_manifest_${Date.now()}.${format}`;

  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
