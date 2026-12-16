import React, { useState, useRef } from 'react';
import { 
  Folder, 
  Film, 
  Image as ImageIcon, 
  Music, 
  Volume2, 
  Mic, 
  Smile, 
  Palette, 
  Upload, 
  Plus, 
  Search, 
  Play, 
  Pause, 
  Sparkles, 
  ShieldCheck, 
  ShieldAlert, 
  FileText, 
  Download, 
  Info, 
  Check, 
  Wand2, 
  Bot, 
  Lock, 
  Unlock, 
  X 
} from 'lucide-react';
import { useEditor } from './EditorContext';
import type { StockAsset, LutPreset } from '../../lib/assets/assetBroker';
import { assetBroker, downloadLicenseManifest } from '../../lib/assets/assetBroker';

type AssetTab = 'media' | 'video' | 'image' | 'music' | 'sfx' | 'voice' | 'stickers' | 'luts';

export function ResourceLibrary() {
  const { 
    media, 
    addMedia, 
    addClip, 
    addStockAsset, 
    setAiModalOpen, 
    setAiModalTab,
    selectedClipId,
    updateClip,
    clips,
    elevenLabsTier,
    setElevenLabsTier,
    hasNonCommercialAssets
  } = useEditor();

  const [activeTab, setActiveTab] = useState<AssetTab>('video');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Default Search Filter: Commercial-Use Only (per Broker Rules)
  const [commercialOnly, setCommercialOnly] = useState(true);

  const [previewAudioUrl, setPreviewAudioUrl] = useState<string | null>(null);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [licenseInspectorAsset, setLicenseInspectorAsset] = useState<any | null>(null);
  const [aiPrompt, setAiPrompt] = useState('');
  const [isAiGenerating, setIsAiGenerating] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const audioPreviewRef = useRef<HTMLAudioElement | null>(null);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      addMedia(e.target.files[0]);
    }
  };

  const togglePlayAudio = (url: string) => {
    if (previewAudioUrl === url && isPlayingAudio) {
      audioPreviewRef.current?.pause();
      setIsPlayingAudio(false);
    } else {
      setPreviewAudioUrl(url);
      setIsPlayingAudio(true);
      if (audioPreviewRef.current) {
        audioPreviewRef.current.src = url;
        audioPreviewRef.current.play().catch((e) => console.error('Audio play error:', e));
      }
    }
  };

  const handleApplyLut = (lutId: string) => {
    if (selectedClipId) {
      updateClip(selectedClipId, { lut: lutId });
    }
  };

  const handleGenerateAiAsset = () => {
    if (!aiPrompt) return;
    setIsAiGenerating(true);
    setTimeout(() => {
      setIsAiGenerating(false);
      setAiPrompt('');
      if (activeTab === 'video') {
        const vid = assetBroker.getVideos()[0];
        addStockAsset(vid);
      } else if (activeTab === 'image') {
        const img = assetBroker.getImages()[0];
        addStockAsset(img);
      }
    }, 1200);
  };

  // Query Asset Broker with commercialOnly filter
  const videos = assetBroker.getVideos(searchQuery, commercialOnly);
  const images = assetBroker.getImages(searchQuery, commercialOnly);
  const music = assetBroker.getMusic(searchQuery, commercialOnly);
  const sfx = assetBroker.getSfx(searchQuery, commercialOnly);
  const voices = assetBroker.getVoices();
  const stickers = assetBroker.getStickers(searchQuery);
  const luts = assetBroker.getLuts();

  return (
    <div className="flex h-full w-full bg-background border-r border-border select-none">
      
      {/* Hidden audio player for auditioning sounds */}
      <audio 
        ref={audioPreviewRef} 
        onEnded={() => setIsPlayingAudio(false)} 
        className="hidden" 
      />

      {/* Left Icon Strip: 8 Modular Asset Hub Domains */}
      <div className="w-16 h-full flex flex-col items-center py-3 gap-2 border-r border-border/50 bg-muted/20 flex-shrink-0">
        <TabButton 
          icon={<Folder className="w-5 h-5" />} 
          label="Media" 
          active={activeTab === 'media'} 
          onClick={() => setActiveTab('media')} 
        />
        <TabButton 
          icon={<Film className="w-5 h-5" />} 
          label="Video" 
          active={activeTab === 'video'} 
          onClick={() => setActiveTab('video')} 
        />
        <TabButton 
          icon={<ImageIcon className="w-5 h-5" />} 
          label="Photos" 
          active={activeTab === 'image'} 
          onClick={() => setActiveTab('image')} 
        />
        <TabButton 
          icon={<Music className="w-5 h-5" />} 
          label="Music" 
          active={activeTab === 'music'} 
          onClick={() => setActiveTab('music')} 
        />
        <TabButton 
          icon={<Volume2 className="w-5 h-5" />} 
          label="SFX" 
          active={activeTab === 'sfx'} 
          onClick={() => setActiveTab('sfx')} 
        />
        <TabButton 
          icon={<Mic className="w-5 h-5" />} 
          label="Voice" 
          active={activeTab === 'voice'} 
          onClick={() => setActiveTab('voice')} 
        />
        <TabButton 
          icon={<Smile className="w-5 h-5" />} 
          label="Stickers" 
          active={activeTab === 'stickers'} 
          onClick={() => setActiveTab('stickers')} 
        />
        <TabButton 
          icon={<Palette className="w-5 h-5" />} 
          label="LUTs / FX" 
          active={activeTab === 'luts'} 
          onClick={() => setActiveTab('luts')} 
        />

        <div className="w-8 h-px bg-border/50 my-1" />

        {/* AI Tools Quick Trigger */}
        <button
          onClick={() => {
            setAiModalTab('captions');
            setAiModalOpen(true);
          }}
          className="p-2.5 rounded-xl bg-primary/20 text-primary hover:bg-primary/30 transition-all flex flex-col items-center gap-1 shadow-sm hover:scale-105"
          title="OpenCut AI Tools Studio"
        >
          <Sparkles className="w-5 h-5 text-primary animate-pulse" />
          <span className="text-[9px] font-bold">AI Tools</span>
        </button>
      </div>

      {/* Main Asset Browser */}
      <div className="flex-1 h-full flex flex-col min-w-0 bg-background">
        
        {/* Header & Commercial Filter Controls */}
        <div className="p-3 border-b border-border/50 space-y-2.5 bg-muted/10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="font-bold text-xs text-foreground capitalize tracking-wide">
                {activeTab === 'media' ? 'Project Imports' 
                  : activeTab === 'video' ? '01-Stock-Video (Pexels & Pixabay)' 
                  : activeTab === 'image' ? '02-Stock-Images (Pixabay & Unsplash)' 
                  : activeTab === 'music' ? '03-Music (Pixabay & Freesound)' 
                  : activeTab === 'sfx' ? '04-SFX (Freesound & Pixabay)' 
                  : activeTab === 'voice' ? '05-Voice-VO (ElevenLabs TTS)' 
                  : activeTab === 'stickers' ? '06-Stickers (OpenMoji & Noto)' 
                  : '07-FX-LUTs (36 FFmpeg Cine Filters)'}
              </span>
            </div>

            <div className="flex items-center gap-2">
              {/* Manifest Download Button */}
              <button
                onClick={() => downloadLicenseManifest('json', clips, media)}
                className="flex items-center gap-1 px-2 py-1 rounded bg-muted hover:bg-muted/80 text-[10px] font-mono text-muted-foreground hover:text-foreground transition-all border border-border/60"
                title="Download Project License Manifest (.json)"
              >
                <FileText className="w-3 h-3 text-primary" />
                <span>Manifest</span>
              </button>

              {activeTab === 'media' && (
                <button 
                  onClick={() => fileInputRef.current?.click()}
                  className="flex items-center gap-1.5 px-2.5 py-1 bg-primary text-primary-foreground rounded-lg text-xs font-semibold hover:bg-primary/90 transition-colors shadow-sm"
                >
                  <Upload className="w-3.5 h-3.5" />
                  Import
                </button>
              )}
            </div>
          </div>

          {/* Search & Commercial Filter Bar */}
          <div className="flex items-center gap-2">
            {activeTab !== 'luts' && (
              <div className="relative flex-1">
                <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={`Search ${activeTab}...`}
                  className="w-full bg-background border border-border/60 rounded-xl pl-8 pr-3 py-1.5 text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                />
              </div>
            )}

            {/* Commercial-Use Only Toggle (Default ON per Broker Invariant) */}
            {(activeTab === 'video' || activeTab === 'image' || activeTab === 'music' || activeTab === 'sfx') && (
              <button
                onClick={() => setCommercialOnly(!commercialOnly)}
                className={'flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-[11px] font-bold transition-all ' + (
                  commercialOnly 
                    ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-400' 
                    : 'bg-muted/30 border-border/60 text-muted-foreground hover:text-foreground'
                )}
                title="Filter assets cleared for commercial monetization"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>Commercial-Use</span>
              </button>
            )}
          </div>

          {/* Upfront ElevenLabs Commercial Rights Gating Warning Banner */}
          {(activeTab === 'voice' || activeTab === 'sfx') && (
            <div className="p-2 rounded-xl bg-card border border-amber-500/30 flex items-center justify-between text-xs animate-in fade-in">
              <div className="flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <div>
                  <span className="font-bold text-foreground">ElevenLabs Commercial Rights: </span>
                  <span className="text-muted-foreground text-[11px]">
                    {elevenLabsTier === 'free' 
                      ? 'Free Tier active (Non-commercial use, 10k chars/mo).' 
                      : 'Paid Tier active (Full commercial monetization rights granted).'}
                  </span>
                </div>
              </div>

              <button
                onClick={() => setElevenLabsTier(elevenLabsTier === 'free' ? 'paid' : 'free')}
                className={'px-2.5 py-1 rounded-lg text-[10px] font-bold border transition-all flex items-center gap-1 ' + (
                  elevenLabsTier === 'paid' 
                    ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40' 
                    : 'bg-amber-500/20 text-amber-400 border-amber-500/40 hover:bg-amber-500/30'
                )}
              >
                {elevenLabsTier === 'paid' ? <Unlock className="w-3 h-3" /> : <Lock className="w-3 h-3" />}
                {elevenLabsTier === 'paid' ? 'Paid Tier' : 'Upgrade to Paid Tier'}
              </button>
            </div>
          )}

          {/* AI Generator Prompt Bar */}
          {(activeTab === 'video' || activeTab === 'image') && (
            <div className="flex items-center gap-2 pt-0.5">
              <input 
                type="text"
                value={aiPrompt}
                onChange={(e) => setAiPrompt(e.target.value)}
                placeholder={activeTab === 'video' ? 'Runway/Luma text-to-video prompt...' : 'SDXL/Flux text-to-image prompt...'}
                className="flex-1 bg-background border border-border/60 rounded-xl px-3 py-1.5 text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary"
              />
              <button 
                onClick={handleGenerateAiAsset}
                disabled={isAiGenerating || !aiPrompt.trim()}
                className="px-3 py-1.5 bg-primary text-primary-foreground text-xs font-bold rounded-xl hover:bg-primary/90 transition-all flex items-center gap-1 shadow-sm disabled:opacity-50"
              >
                <Sparkles className="w-3.5 h-3.5" />
                {isAiGenerating ? 'Generating...' : 'Generate'}
              </button>
            </div>
          )}

        </div>

        {/* Scrollable Asset List */}
        <div className="flex-1 overflow-y-auto p-3 space-y-3">
          
          {/* TAB: User Media (Imports) */}
          {activeTab === 'media' && (
            <div className="space-y-3">
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleUpload} 
                accept="video/*,audio/*,image/*" 
                className="hidden" 
              />

              {media.length === 0 ? (
                <div 
                  onClick={() => fileInputRef.current?.click()}
                  className="border-2 border-dashed border-border/80 hover:border-primary rounded-2xl p-8 flex flex-col items-center justify-center gap-3 cursor-pointer transition-colors group bg-muted/5"
                >
                  <div className="w-12 h-12 rounded-full bg-muted/40 group-hover:bg-primary/10 flex items-center justify-center transition-colors">
                    <Upload className="w-6 h-6 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                  <div className="text-center">
                    <div className="text-xs font-semibold text-foreground">Click to import video or audio</div>
                    <div className="text-[11px] text-muted-foreground mt-0.5">MP4, MOV, WebM, MP3, WAV supported</div>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2.5">
                  {media.map((item) => (
                    <div 
                      key={item.id}
                      className="group relative rounded-xl border border-border/60 bg-muted/20 hover:border-primary overflow-hidden transition-all shadow-sm"
                    >
                      <div className="aspect-video bg-black/40 flex items-center justify-center overflow-hidden relative">
                        {item.type === 'video' ? (
                          <video src={item.url} className="w-full h-full object-cover" muted />
                        ) : item.type === 'image' || item.type === 'sticker' ? (
                          <img src={item.url} className="w-full h-full object-cover" alt={item.name} />
                        ) : (
                          <div className="flex flex-col items-center justify-center text-muted-foreground">
                            <Music className="w-8 h-8 text-primary" />
                            <span className="text-[10px] font-mono mt-1 font-semibold">{item.duration}s</span>
                          </div>
                        )}
                        <span className="absolute bottom-1 right-1 text-[9px] font-mono bg-black/80 text-white px-1 rounded">
                          {item.type.toUpperCase()}
                        </span>
                      </div>

                      <div className="p-2 space-y-1">
                        <div className="text-[11px] font-medium text-foreground truncate">{item.name}</div>
                        <div className="flex items-center justify-between text-[10px] text-muted-foreground">
                          <span className="truncate max-w-[110px] text-emerald-400 font-mono">{item.licenseTag || 'Commercial OK'}</span>
                          <button 
                            onClick={() => addClip(item.id, item.type)}
                            className="p-1 rounded bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
                            title="Add to timeline"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB: Stock Video (01-stock-video) */}
          {activeTab === 'video' && (
            <div className="grid grid-cols-2 gap-2.5">
              {videos.map((vid) => (
                <div 
                  key={vid.id}
                  className="group relative rounded-xl border border-border/60 bg-muted/10 hover:border-primary overflow-hidden transition-all shadow-sm flex flex-col"
                >
                  <div className="aspect-[9/16] bg-black/40 relative overflow-hidden">
                    <img src={vid.thumbnailUrl} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" alt={vid.title} />
                    
                    <div className="absolute top-1.5 left-1.5 flex items-center gap-1 bg-black/70 backdrop-blur-sm px-1.5 py-0.5 rounded text-[9px] font-mono text-emerald-400 font-semibold">
                      <ShieldCheck className="w-3 h-3 text-emerald-400" />
                      <span>{vid.license.type}</span>
                    </div>

                    <span className="absolute bottom-1.5 right-1.5 text-[9px] font-mono bg-black/80 text-white px-1.5 py-0.5 rounded font-bold">
                      {vid.duration}s
                    </span>
                  </div>

                  <div className="p-2 space-y-1.5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="text-xs font-bold text-foreground truncate">{vid.title}</div>
                      <div className="text-[10px] text-muted-foreground truncate">{vid.category}</div>
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <button
                        onClick={() => setLicenseInspectorAsset(vid)}
                        className="text-[10px] text-muted-foreground hover:text-foreground flex items-center gap-1 font-mono"
                      >
                        <Info className="w-3 h-3" />
                        License
                      </button>

                      <button
                        onClick={() => addStockAsset(vid)}
                        className="px-2 py-1 rounded bg-primary text-primary-foreground text-xs font-bold hover:bg-primary/90 flex items-center gap-1 shadow-sm"
                      >
                        <Plus className="w-3 h-3" />
                        Add
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB: Stock Photos (02-stock-images) */}
          {activeTab === 'image' && (
            <div className="grid grid-cols-2 gap-2.5">
              {images.map((img) => (
                <div 
                  key={img.id}
                  className="group relative rounded-xl border border-border/60 bg-muted/10 hover:border-primary overflow-hidden transition-all shadow-sm flex flex-col"
                >
                  <div className="aspect-square bg-black/40 relative overflow-hidden">
                    <img src={img.thumbnailUrl} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" alt={img.title} />
                    
                    <div className="absolute top-1.5 left-1.5 flex items-center gap-1 bg-black/70 backdrop-blur-sm px-1.5 py-0.5 rounded text-[9px] font-mono text-emerald-400 font-semibold">
                      <ShieldCheck className="w-3 h-3 text-emerald-400" />
                      <span>{img.license.type}</span>
                    </div>
                  </div>

                  <div className="p-2 space-y-1.5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="text-xs font-bold text-foreground truncate">{img.title}</div>
                      <div className="text-[10px] text-muted-foreground truncate">{img.category}</div>
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <button
                        onClick={() => setLicenseInspectorAsset(img)}
                        className="text-[10px] text-muted-foreground hover:text-foreground flex items-center gap-1 font-mono"
                      >
                        <Info className="w-3 h-3" />
                        License
                      </button>

                      <button
                        onClick={() => addStockAsset(img)}
                        className="px-2 py-1 rounded bg-primary text-primary-foreground text-xs font-bold hover:bg-primary/90 flex items-center gap-1 shadow-sm"
                      >
                        <Plus className="w-3 h-3" />
                        Add
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB: Royalty-Free Music (03-music) */}
          {activeTab === 'music' && (
            <div className="space-y-2">
              {music.map((m) => (
                <div 
                  key={m.id}
                  className="p-2.5 rounded-xl border border-border/60 bg-muted/10 hover:border-primary/50 transition-all flex items-center justify-between gap-3 group"
                >
                  <button 
                    onClick={() => togglePlayAudio(m.url)}
                    className={'w-8 h-8 rounded-lg flex items-center justify-center transition-transform hover:scale-105 ' + (
                      previewAudioUrl === m.url && isPlayingAudio 
                        ? 'bg-primary text-primary-foreground' 
                        : 'bg-primary/10 text-primary'
                    )}
                  >
                    {previewAudioUrl === m.url && isPlayingAudio ? (
                      <Pause className="w-4 h-4 fill-current" />
                    ) : (
                      <Play className="w-4 h-4 fill-current ml-0.5" />
                    )}
                  </button>

                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-bold text-foreground truncate">{m.title}</div>
                    <div className="flex items-center gap-2 text-[10px] text-muted-foreground mt-0.5">
                      <span>{m.category}</span>
                      <span>•</span>
                      <span className="font-mono text-emerald-400 font-bold">{m.bpm} BPM</span>
                      <span>•</span>
                      <span className="font-mono">{m.duration}s</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setLicenseInspectorAsset(m)}
                      className="text-[10px] text-muted-foreground hover:text-foreground"
                    >
                      <Info className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => addStockAsset(m)}
                      className="px-2.5 py-1.5 rounded-lg bg-primary text-primary-foreground text-xs font-bold hover:bg-primary/90 flex items-center gap-1 shadow-sm"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      Add
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB: Sound Effects (04-sfx) */}
          {activeTab === 'sfx' && (
            <div className="space-y-2">
              {sfx.map((s) => (
                <div 
                  key={s.id}
                  className="p-2.5 rounded-xl border border-border/60 bg-muted/10 hover:border-cyan-500/50 transition-all flex items-center justify-between gap-3 group"
                >
                  <button 
                    onClick={() => togglePlayAudio(s.url)}
                    className={'w-8 h-8 rounded-lg flex items-center justify-center transition-transform hover:scale-105 ' + (
                      previewAudioUrl === s.url && isPlayingAudio 
                        ? 'bg-cyan-400 text-black' 
                        : 'bg-cyan-500/20 text-cyan-400'
                    )}
                  >
                    {previewAudioUrl === s.url && isPlayingAudio ? (
                      <Pause className="w-4 h-4 fill-current" />
                    ) : (
                      <Play className="w-4 h-4 fill-current ml-0.5" />
                    )}
                  </button>

                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-bold text-foreground truncate">{s.title}</div>
                    <div className="flex items-center gap-2 text-[10px] text-muted-foreground mt-0.5">
                      <span>{s.category}</span>
                      <span>•</span>
                      <span className="font-mono">{s.duration}s</span>
                      <span>•</span>
                      <span className="font-mono text-emerald-400">{s.license.type}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setLicenseInspectorAsset(s)}
                      className="text-[10px] text-muted-foreground hover:text-foreground"
                    >
                      <Info className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => addStockAsset(s)}
                      className="px-2.5 py-1.5 rounded-lg bg-cyan-600 text-white text-xs font-bold hover:bg-cyan-500 flex items-center gap-1 shadow-sm"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      Add
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB: Voice VO Profiles (05-voice-vo) */}
          {activeTab === 'voice' && (
            <div className="space-y-2.5">
              {voices.map((v) => (
                <div 
                  key={v.id}
                  className="p-3 rounded-xl border border-border/60 bg-muted/10 hover:border-emerald-500/50 transition-all flex flex-col gap-2 group"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-xs">
                        <Mic className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-foreground">{v.name}</div>
                        <div className="text-[10px] text-muted-foreground">{v.tone} • {v.category}</div>
                      </div>
                    </div>

                    <span className={'text-[9px] font-mono font-bold px-1.5 py-0.5 rounded ' + (
                      elevenLabsTier === 'paid' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400'
                    )}>
                      {elevenLabsTier === 'paid' ? 'Commercial OK' : 'Free Non-Commercial'}
                    </span>
                  </div>

                  <p className="text-[11px] text-muted-foreground line-clamp-2">
                    {v.description}
                  </p>

                  <div className="flex items-center justify-between pt-1 border-t border-border/40">
                    <button
                      onClick={() => togglePlayAudio(v.sampleAudioUrl)}
                      className="text-[10px] text-primary hover:underline flex items-center gap-1 font-semibold"
                    >
                      <Play className="w-3 h-3 fill-current" />
                      Audition Sample
                    </button>

                    <button
                      onClick={() => addStockAsset({
                        id: v.id,
                        title: `${v.name} Voiceover`,
                        type: 'voice',
                        duration: 5,
                        url: v.sampleAudioUrl,
                        license: {
                          type: elevenLabsTier === 'paid' ? 'ElevenLabsCommercial' : 'ElevenLabsFree',
                          commercialUse: elevenLabsTier === 'paid',
                          attributionRequired: elevenLabsTier === 'free',
                          details: v.tierNote,
                          sourceUrl: 'https://elevenlabs.io'
                        }
                      })}
                      className="px-2.5 py-1 rounded-lg bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-500 flex items-center gap-1 shadow-sm"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      Insert VO Track
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB: Stickers & OpenMoji (06-emoji-stickers) */}
          {activeTab === 'stickers' && (
            <div className="grid grid-cols-3 gap-2.5">
              {stickers.map((stk) => (
                <div 
                  key={stk.id}
                  onClick={() => addStockAsset(stk)}
                  className="group p-3 rounded-xl border border-border/60 bg-muted/10 hover:border-primary transition-all flex flex-col items-center justify-center gap-2 cursor-pointer relative shadow-sm hover:scale-105"
                >
                  <img src={stk.url} className="w-12 h-12 object-contain" alt={stk.title} />
                  <span className="text-[10px] font-medium text-foreground truncate max-w-full text-center">{stk.title}</span>
                  
                  <div className="absolute top-1 right-1 bg-primary text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                    <Plus className="w-3 h-3" />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB: LUTs & Color Grading FX (07-fx-luts - 36 Curated Presets) */}
          {activeTab === 'luts' && (
            <div className="space-y-2">
              <div className="text-[11px] text-muted-foreground mb-2 flex items-center justify-between">
                <span>36 Free Hollywood & Analog FFmpeg LUTs:</span>
                <span className="font-mono text-emerald-400 font-bold">100% Free Forever</span>
              </div>
              <div className="grid grid-cols-1 gap-2">
                {luts.map((lut) => (
                  <div 
                    key={lut.id}
                    onClick={() => handleApplyLut(lut.id)}
                    className="p-3 rounded-xl border border-border/60 bg-muted/10 hover:border-primary transition-all flex items-center justify-between cursor-pointer group"
                  >
                    <div className="flex items-center gap-3">
                      <div 
                        className="w-7 h-7 rounded-lg flex items-center justify-center text-white text-[10px] font-bold shadow-sm" 
                        style={{ backgroundColor: lut.previewColor }}
                      >
                        FX
                      </div>
                      <div>
                        <div className="text-xs font-bold text-foreground group-hover:text-primary transition-colors">{lut.name}</div>
                        <div className="text-[10px] text-muted-foreground">{lut.description}</div>
                      </div>
                    </div>
                    <button className="px-2.5 py-1 text-[11px] font-bold rounded bg-primary/10 text-primary border border-primary/20 group-hover:bg-primary group-hover:text-white transition-all">
                      Apply
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

      </div>

      {/* Licensing Guardrails Inspector Modal */}
      {licenseInspectorAsset && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 backdrop-blur-sm animate-in fade-in">
          <div className="bg-card border border-border rounded-2xl p-6 max-w-md w-full shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-border/50 pb-3">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-400" />
                <h3 className="font-bold text-sm text-foreground">Licensing Guardrail Check</h3>
              </div>
              <button onClick={() => setLicenseInspectorAsset(null)} className="text-muted-foreground hover:text-foreground">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <span className="text-muted-foreground">Asset Title:</span>
                <div className="font-bold text-foreground mt-0.5">{licenseInspectorAsset.title || licenseInspectorAsset.name}</div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <div className="p-3 rounded-xl bg-muted/30 border border-border/50">
                  <div className="text-muted-foreground">License Model:</div>
                  <div className="font-bold text-emerald-400 font-mono mt-0.5">{licenseInspectorAsset.license?.type || 'CC0'}</div>
                </div>

                <div className="p-3 rounded-xl bg-muted/30 border border-border/50">
                  <div className="text-muted-foreground">Commercial Use:</div>
                  <div className="font-bold text-emerald-400 font-mono mt-0.5">
                    {licenseInspectorAsset.license?.commercialUse ? '100% Permitted' : 'Non-Commercial Only'}
                  </div>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-300">
                {licenseInspectorAsset.license?.details || 'Permissive license cleared for worldwide social media distribution.'}
              </div>
            </div>

            <button 
              onClick={() => setLicenseInspectorAsset(null)}
              className="w-full py-2 bg-primary text-primary-foreground text-xs font-bold rounded-xl"
            >
              Close Inspector
            </button>
          </div>
        </div>
      )}

    </div>
  );
}

function TabButton({ icon, label, active, onClick }: { icon: React.ReactNode; label: string; active: boolean; onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={'w-12 h-12 rounded-xl flex flex-col items-center justify-center gap-0.5 transition-all ' + (
        active 
          ? 'bg-primary text-primary-foreground shadow-md shadow-primary/25' 
          : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
      )}
      title={label}
    >
      {icon}
      <span className="text-[9px] font-medium leading-none">{label}</span>
    </button>
  );
}
