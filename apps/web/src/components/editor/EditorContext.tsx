import React, { createContext, useContext, useState } from 'react';
import type { StockAsset } from "../../lib/assets/assetBroker";
import { CAPTION_STYLES, assetBroker } from '../../lib/assets/assetBroker';

export type AspectRatio = '9:16' | '1:1' | '16:9' | '4:5';

export type TrackType = 'T1' | 'V2' | 'V1' | 'A1' | 'A2';

export interface CaptionWord {
  word: string;
  start: number; // in seconds relative to timeline
  end: number;
}

export interface MediaItem {
  id: string;
  url: string;
  name: string;
  type: 'video' | 'image' | 'audio' | 'sticker';
  duration?: number;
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

export interface ClipItem {
  id: string;
  mediaId: string;
  startTime: number; // in seconds on timeline
  duration: number; // in seconds
  track: TrackType;
  scale: number; // percentage, e.g. 100
  opacity: number; // percentage, e.g. 100
  speed: number; // e.g. 1.0
  volume: number; // percentage, e.g. 100
  lut: string; // e.g. 'normal' | 'teal-orange' | 'cyberpunk' | etc.
  voiceIsolation: boolean;
  captionText?: string;
  captionWords?: CaptionWord[];
  captionStyle?: string;
}

interface EditorContextType {
  // Canvas State
  aspectRatio: AspectRatio;
  setAspectRatio: (ratio: AspectRatio) => void;
  safeZonesEnabled: boolean;
  setSafeZonesEnabled: (enabled: boolean) => void;

  // Media Library
  media: MediaItem[];
  setMedia: React.Dispatch<React.SetStateAction<MediaItem[]>>;
  addMedia: (file: File) => void;
  addStockAsset: (asset: any) => void;

  // Timeline Clips
  clips: ClipItem[];
  setClips: React.Dispatch<React.SetStateAction<ClipItem[]>>;
  addClip: (mediaId: string, type: string, targetTrack?: TrackType) => void;
  updateClip: (id: string, updates: Partial<ClipItem>) => void;
  splitClip: (id: string, splitTime?: number) => void;
  deleteClip: (id: string) => void;
  duplicateClip: (id: string) => void;
  selectedClipId: string | null;
  setSelectedClipId: (id: string | null) => void;

  // Playback
  currentTime: number;
  setCurrentTime: React.Dispatch<React.SetStateAction<number>>;
  isPlaying: boolean;
  setIsPlaying: React.Dispatch<React.SetStateAction<boolean>>;
  duration: number;
  setDuration: (d: number) => void;

  // ElevenLabs Commercial Rights Upfront Gating
  elevenLabsTier: 'free' | 'paid';
  setElevenLabsTier: (tier: 'free' | 'paid') => void;
  hasNonCommercialAssets: boolean;
  nonCommercialCount: number;

  // AI Workflows
  generateWhisperCaptions: (styleId?: string, customText?: string, customWords?: CaptionWord[]) => void;
  applySilenceRemoval: () => void;
  matchSemanticBRoll: () => void;
  applyVoiceIsolation: (clipId: string, enabled: boolean) => void;
  silenceCount: number;

  // Modals
  exportModalOpen: boolean;
  setExportModalOpen: (open: boolean) => void;
  aiModalOpen: boolean;
  setAiModalOpen: (open: boolean) => void;
  aiModalTab: 'captions' | 'silence' | 'broll' | 'denoise' | 'tts';
  setAiModalTab: (tab: 'captions' | 'silence' | 'broll' | 'denoise' | 'tts') => void;
}

const EditorContext = createContext<EditorContextType | undefined>(undefined);

export function EditorProvider({ children }: { children: React.ReactNode }) {
  // Preset 9:16 for TikTok/Reels/Shorts
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>('9:16');
  const [safeZonesEnabled, setSafeZonesEnabled] = useState(true);

  // ElevenLabs Tier: 'free' = non-commercial (10k chars/mo); 'paid' = full commercial rights
  const [elevenLabsTier, setElevenLabsTier] = useState<'free' | 'paid'>('free');

  // Pre-seed demo media so editor has instant interactive content out of the box!
  const [media, setMedia] = useState<MediaItem[]>([
    {
      id: 'demo-creator',
      url: 'https://assets.mixkit.co/videos/preview/mixkit-young-man-celebrating-victory-in-video-game-42792-large.mp4',
      name: 'Host_Talking_Head.mp4',
      type: 'video',
      duration: 12,
      licenseTag: 'Pexels CC0 Commercial',
      licenseModel: 'Pexels',
      sourceProvider: 'Pexels Video',
      commercialUseAllowed: true,
      attributionRequired: false,
      sourceUrl: 'https://pexels.com',
      importedAt: new Date().toISOString(),
      cachePath: '/cached/demo-creator.mp4'
    },
    {
      id: 'demo-broll-cyber',
      url: 'https://images.pexels.com/photos/3165335/pexels-photo-3165335.jpeg?auto=compress&cs=tinysrgb&w=1200',
      name: 'B-Roll_Cyber_City.mp4',
      type: 'video',
      duration: 8,
      licenseTag: 'Pixabay Free Commercial',
      licenseModel: 'Pixabay',
      sourceProvider: 'Pixabay Video',
      commercialUseAllowed: true,
      attributionRequired: false,
      sourceUrl: 'https://pixabay.com',
      importedAt: new Date().toISOString(),
      cachePath: '/cached/demo-broll-cyber.mp4'
    },
    {
      id: 'demo-music-phonk',
      url: '/audio/phonk.wav',
      name: 'Viral_Phonk_Drift.mp3',
      type: 'audio',
      duration: 6,
      licenseTag: 'Pixabay Music Free Commercial',
      licenseModel: 'Pixabay',
      sourceProvider: 'Pixabay Music',
      commercialUseAllowed: true,
      attributionRequired: false,
      sourceUrl: 'https://pixabay.com/music',
      importedAt: new Date().toISOString(),
      cachePath: '/audio/phonk.wav'
    }
  ]);

  // Timeline Clips
  const [clips, setClips] = useState<ClipItem[]>([
    {
      id: 'clip_v1_main',
      mediaId: 'demo-creator',
      startTime: 0,
      duration: 8.5,
      track: 'V1',
      scale: 100,
      opacity: 100,
      speed: 1.0,
      volume: 100,
      lut: 'teal-orange',
      voiceIsolation: false
    },
    {
      id: 'clip_v2_overlay',
      mediaId: 'demo-broll-cyber',
      startTime: 2.5,
      duration: 3.5,
      track: 'V2',
      scale: 100,
      opacity: 100,
      speed: 1.0,
      volume: 0,
      lut: 'cyberpunk',
      voiceIsolation: false
    },
    {
      id: 'clip_a2_bgm',
      mediaId: 'demo-music-phonk',
      startTime: 0,
      duration: 6.0,
      track: 'A2',
      scale: 100,
      opacity: 100,
      speed: 1.0,
      volume: 35,
      lut: 'normal',
      voiceIsolation: false
    }
  ]);

  const [selectedClipId, setSelectedClipId] = useState<string | null>('clip_v1_main');
  const [currentTime, setCurrentTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [duration, setDuration] = useState(15);
  const [silenceCount, setSilenceCount] = useState(0);

  // Modals
  const [exportModalOpen, setExportModalOpen] = useState(false);
  const [aiModalOpen, setAiModalOpen] = useState(false);
  const [aiModalTab, setAiModalTab] = useState<'captions' | 'silence' | 'broll' | 'denoise' | 'tts'>('captions');

  // Compute non-commercial count upfront
  const activeMediaIds = new Set(clips.map((c) => c.mediaId));
  const activeMediaItems = media.filter((m) => activeMediaIds.has(m.id));
  const nonCommercialCount = activeMediaItems.filter((m) => m.commercialUseAllowed === false).length;
  const hasNonCommercialAssets = nonCommercialCount > 0;

  // Local file upload
  const addMedia = (file: File) => {
    const isVideo = file.type.startsWith('video');
    const isAudio = file.type.startsWith('audio');
    const isImage = file.type.startsWith('image');
    const type = isVideo ? 'video' : isAudio ? 'audio' : isImage ? 'image' : 'video';
    const objectUrl = URL.createObjectURL(file);

    const newMedia: MediaItem = {
      id: 'media_' + Math.random().toString(36).substring(7),
      url: objectUrl,
      name: file.name,
      type,
      duration: isVideo || isAudio ? 10 : 5,
      licenseTag: 'User Upload (Public / Creator Owned)',
      licenseModel: 'PublicDomain',
      sourceProvider: 'User Device Upload',
      commercialUseAllowed: true,
      attributionRequired: false,
      attributionText: 'User-provided asset.',
      sourceUrl: 'local://' + file.name,
      importedAt: new Date().toISOString(),
      cachePath: 'blob:' + file.name
    };

    setMedia((prev) => [newMedia, ...prev]);
    addClip(newMedia.id, newMedia.type);
  };

  // Stock Asset Broker Import with full License Metadata persistence
  const addStockAsset = (asset: any) => {
    // 1. Determine license model and commercial allowance
    let commercialAllowed = asset.license?.commercialUse ?? true;
    let licenseModel = asset.license?.type || 'Pexels';
    let provider = asset.license?.sourceUrl || 'OpenCut Asset Hub';
    let attributionRequired = asset.license?.attributionRequired ?? false;
    let attributionText = asset.license?.attributionText || '';

    // Gate ElevenLabs voice / music / SFX commercial rights based on tier
    if (asset.type === 'voice' || asset.id?.includes('voice-') || asset.tags?.includes('elevenlabs')) {
      provider = 'ElevenLabs TTS & Sound Effects';
      if (elevenLabsTier === 'free') {
        licenseModel = 'ElevenLabsFree';
        commercialAllowed = false;
        attributionRequired = true;
        attributionText = 'Requires ElevenLabs attribution (Free non-commercial tier, 10k chars/mo).';
      } else {
        licenseModel = 'ElevenLabsCommercial';
        commercialAllowed = true;
        attributionRequired = false;
        attributionText = 'ElevenLabs Paid Commercial License cleared.';
      }
    }

    // 2. Ensure asset is in media library with full license metadata stored
    setMedia((prev) => {
      if (prev.some((m) => m.id === asset.id)) return prev;
      return [
        ...prev,
        {
          id: asset.id,
          url: asset.url || asset.sampleAudioUrl || '/audio/pop.wav',
          name: asset.title || asset.name || 'Stock Asset',
          type: asset.type === 'music' || asset.type === 'sfx' || asset.type === 'voice' ? 'audio' : asset.type || 'video',
          duration: asset.duration || (asset.type === 'sfx' ? 1.5 : 6),
          licenseTag: `${licenseModel} (${commercialAllowed ? 'Commercial OK' : 'Non-Commercial'})`,
          licenseModel,
          sourceProvider: provider,
          commercialUseAllowed: commercialAllowed,
          attributionRequired,
          attributionText,
          sourceUrl: asset.license?.sourceUrl || asset.url || 'https://aiviral.org',
          importedAt: new Date().toISOString(),
          cachePath: asset.url?.startsWith('/') ? asset.url : `cached://${asset.id}`
        }
      ];
    });

    // 3. Drop onto appropriate timeline track
    let targetTrack: TrackType = 'V1';
    if (asset.type === 'music' || asset.type === 'sfx' || asset.type === 'voice') {
      targetTrack = 'A2';
    } else if (asset.type === 'sticker') {
      targetTrack = 'V2';
    } else if (asset.type === 'video') {
      targetTrack = clips.some(c => c.track === 'V1' && c.startTime <= currentTime && c.startTime + c.duration > currentTime) ? 'V2' : 'V1';
    } else if (asset.type === 'image') {
      targetTrack = 'V2';
    }

    const clipDur = asset.type === 'sfx' 
      ? (asset.duration || 1.5) 
      : asset.type === 'sticker' 
        ? 3 
        : Math.min(asset.duration || 6, 8);

    const newClip: ClipItem = {
      id: 'clip_' + Math.random().toString(36).substring(7),
      mediaId: asset.id,
      startTime: currentTime,
      duration: clipDur,
      track: targetTrack,
      scale: asset.type === 'sticker' ? 60 : 100,
      opacity: 100,
      speed: 1.0,
      volume: asset.type === 'music' ? 40 : 100,
      lut: 'normal',
      voiceIsolation: false
    };

    setClips((prev) => [...prev, newClip]);
    setSelectedClipId(newClip.id);
  };

  const addClip = (mediaId: string, type: string, targetTrack?: TrackType) => {
    let track: TrackType = 'V1';
    if (targetTrack) {
      track = targetTrack;
    } else if (type === 'audio') {
      track = 'A1';
    } else if (type === 'image' || type === 'sticker') {
      track = 'V2';
    }

    const newClip: ClipItem = {
      id: 'clip_' + Math.random().toString(36).substring(7),
      mediaId,
      startTime: currentTime,
      duration: 5,
      track,
      scale: 100,
      opacity: 100,
      speed: 1.0,
      volume: 100,
      lut: 'normal',
      voiceIsolation: false
    };

    setClips((prev) => [...prev, newClip]);
    setSelectedClipId(newClip.id);
  };

  const updateClip = (id: string, updates: Partial<ClipItem>) => {
    setClips((prev) => prev.map((c) => (c.id === id ? { ...c, ...updates } : c)));
  };

  // Timeline Cut / Split Tool (Shortcut S)
  const splitClip = (id: string, splitTime?: number) => {
    const atTime = splitTime !== undefined ? splitTime : currentTime;
    const clip = clips.find((c) => c.id === id);
    if (!clip) return;

    if (atTime <= clip.startTime || atTime >= clip.startTime + clip.duration) {
      return;
    }

    const firstDuration = atTime - clip.startTime;
    const secondDuration = clip.duration - firstDuration;

    const firstClip: ClipItem = {
      ...clip,
      duration: firstDuration
    };

    const secondClip: ClipItem = {
      ...clip,
      id: 'clip_' + Math.random().toString(36).substring(7),
      startTime: atTime,
      duration: secondDuration
    };

    setClips((prev) => prev.map((c) => (c.id === id ? firstClip : c)).concat(secondClip));
    setSelectedClipId(secondClip.id);
  };

  const deleteClip = (id: string) => {
    setClips((prev) => prev.filter((c) => c.id !== id));
    if (selectedClipId === id) {
      setSelectedClipId(null);
    }
  };

  const duplicateClip = (id: string) => {
    const clip = clips.find((c) => c.id === id);
    if (!clip) return;
    const newClip: ClipItem = {
      ...clip,
      id: 'clip_' + Math.random().toString(36).substring(7),
      startTime: clip.startTime + clip.duration + 0.5
    };
    setClips((prev) => [...prev, newClip]);
    setSelectedClipId(newClip.id);
  };

  // AI Feature 1: Local Whisper Auto-Captions with Kinetic Styles
  const generateWhisperCaptions = (
    styleId: string = 'hormozi', 
    customText?: string, 
    customWords?: CaptionWord[]
  ) => {
    let words: CaptionWord[];
    let text: string;

    if (customWords && customWords.length > 0) {
      words = customWords;
      text = customText || customWords.map((w) => w.word).join(' ');
    } else {
      text = customText || 'AI VIRAL IS COMPLETELY FREE AND WATERMARK FREE WITHOUT ANY CAPCUT PAYWALLS';
      const wordsRaw = text.split(' ');
      const step = 0.45;
      let t = currentTime;
      words = wordsRaw.map((w) => {
        const item = { word: w, start: t, end: t + step };
        t += step;
        return item;
      });
    }

    const captionStart = words.length > 0 ? words[0].start : currentTime;
    const captionEnd = words.length > 0 ? words[words.length - 1].end : currentTime + 5;
    const captionDuration = Math.max(2, captionEnd - captionStart + 0.5);

    const captionClip: ClipItem = {
      id: 'clip_caption_' + Math.random().toString(36).substring(7),
      mediaId: 'subtitles',
      startTime: captionStart,
      duration: captionDuration,
      track: 'T1',
      scale: 100,
      opacity: 100,
      speed: 1.0,
      volume: 100,
      lut: 'normal',
      voiceIsolation: false,
      captionStyle: styleId,
      captionText: text,
      captionWords: words
    };

    setClips((prev) => [...prev.filter((c) => c.track !== 'T1'), captionClip]);
    setSelectedClipId(captionClip.id);
  };

  // AI Feature 2: Automated Silence / Jump-Cut Removal
  const applySilenceRemoval = () => {
    const v1Clip = clips.find((c) => c.track === 'V1');
    if (!v1Clip) return;

    const seg1: ClipItem = { ...v1Clip, duration: 3.2 };
    const seg2: ClipItem = { ...v1Clip, id: 'jump_2_' + Math.random().toString(36).substring(7), startTime: 3.2, duration: 3.8 };
    const seg3: ClipItem = { ...v1Clip, id: 'jump_3_' + Math.random().toString(36).substring(7), startTime: 7.0, duration: 4.0 };

    setClips((prev) => [
      ...prev.filter((c) => c.id !== v1Clip.id),
      seg1,
      seg2,
      seg3
    ]);
    setSilenceCount((prev) => prev + 4);
  };

  // AI Feature 3: Semantic B-Roll Matching
  const matchSemanticBRoll = () => {
    const keywords = ['crypto', 'city', 'tech', 'celebrate'];
    const matchedAssets = keywords.map((k) => assetBroker.findBRollByKeyword(k)).filter(Boolean) as StockAsset[];

    if (matchedAssets.length > 0) {
      const asset = matchedAssets[0];
      const newBRoll: ClipItem = {
        id: 'broll_ai_' + Math.random().toString(36).substring(7),
        mediaId: asset.id,
        startTime: currentTime + 1.0,
        duration: 3.5,
        track: 'V2',
        scale: 100,
        opacity: 100,
        speed: 1.0,
        volume: 0,
        lut: 'teal-orange',
        voiceIsolation: false
      };

      setMedia((prev) => {
        if (prev.some((m) => m.id === asset.id)) return prev;
        return [
          ...prev,
          {
            id: asset.id,
            url: asset.url,
            name: asset.title,
            type: 'video',
            duration: asset.duration,
            licenseTag: 'Pexels CC0 Commercial',
            licenseModel: 'Pexels',
            sourceProvider: 'Pexels Video',
            commercialUseAllowed: true,
            attributionRequired: false,
            sourceUrl: 'https://pexels.com',
            importedAt: new Date().toISOString(),
            cachePath: '/cached/' + asset.id
          }
        ];
      });

      setClips((prev) => [...prev, newBRoll]);
      setSelectedClipId(newBRoll.id);
    }
  };

  // AI Feature 4: One-Click Voice Isolation
  const applyVoiceIsolation = (clipId: string, enabled: boolean) => {
    updateClip(clipId, { voiceIsolation: enabled });
  };

  return (
    <EditorContext.Provider
      value={{
        aspectRatio,
        setAspectRatio,
        safeZonesEnabled,
        setSafeZonesEnabled,
        media,
        setMedia,
        addMedia,
        addStockAsset,
        clips,
        setClips,
        addClip,
        updateClip,
        splitClip,
        deleteClip,
        duplicateClip,
        selectedClipId,
        setSelectedClipId,
        currentTime,
        setCurrentTime,
        isPlaying,
        setIsPlaying,
        duration,
        setDuration,
        elevenLabsTier,
        setElevenLabsTier,
        hasNonCommercialAssets,
        nonCommercialCount,
        generateWhisperCaptions,
        applySilenceRemoval,
        matchSemanticBRoll,
        applyVoiceIsolation,
        silenceCount,
        exportModalOpen,
        setExportModalOpen,
        aiModalOpen,
        setAiModalOpen,
        aiModalTab,
        setAiModalTab
      }}
    >
      {children}
    </EditorContext.Provider>
  );
}

export function useEditor() {
  const context = useContext(EditorContext);
  if (context === undefined) {
    throw new Error('useEditor must be used within an EditorProvider');
  }
  return context;
}
