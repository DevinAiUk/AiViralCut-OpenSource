import React, { useState } from 'react';
import { 
  SlidersHorizontal, 
  Volume2, 
  Wand2, 
  ShieldCheck, 
  Palette, 
  Zap, 
  Gauge, 
  Sparkles, 
  Scissors, 
  Film,
  Type
} from 'lucide-react';
import { useEditor } from './EditorContext';
import { LUT_PRESETS, CAPTION_STYLES } from '../../lib/assets/assetBroker';

type PropertiesTab = 'video' | 'audio' | 'ai';

export function PropertiesPanel() {
  const { 
    clips, 
    selectedClipId, 
    updateClip, 
    setAiModalOpen, 
    setAiModalTab 
  } = useEditor();

  const [activeTab, setActiveTab] = useState<PropertiesTab>('video');

  const selectedClip = clips.find(c => c.id === selectedClipId);

  if (!selectedClip) {
    return (
      <div className="flex h-full w-full flex-col bg-background border-l border-border items-center justify-center text-muted-foreground p-6 text-center select-none">
        <SlidersHorizontal className="w-10 h-10 mb-3 opacity-20" />
        <p className="text-xs font-bold text-foreground">No Clip Selected</p>
        <p className="text-[11px] text-muted-foreground mt-1 max-w-[200px]">
          Click any clip on tracks T1, V1, V2, A1, or A2 to adjust properties.
        </p>
      </div>
    );
  }

  const isAudioTrack = selectedClip.track.startsWith('A');
  const isTextTrack = selectedClip.track === 'T1';

  return (
    <div className="flex h-full w-full flex-col bg-background border-l border-border select-none">
      
      {/* Header Tabs */}
      <div className="h-11 border-b border-border/50 flex bg-muted/10">
        <button 
          onClick={() => setActiveTab('video')}
          className={'flex-1 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors border-b-2 ' + (
            activeTab === 'video' ? 'border-primary text-primary bg-primary/5' : 'border-transparent text-muted-foreground hover:text-foreground'
          )}
        >
          {isTextTrack ? <Type className="w-3.5 h-3.5" /> : <Film className="w-3.5 h-3.5" />}
          {isTextTrack ? 'Text' : 'Visual'}
        </button>

        <button 
          onClick={() => setActiveTab('audio')}
          className={'flex-1 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors border-b-2 ' + (
            activeTab === 'audio' ? 'border-primary text-primary bg-primary/5' : 'border-transparent text-muted-foreground hover:text-foreground'
          )}
        >
          <Volume2 className="w-3.5 h-3.5" />
          Audio
        </button>

        <button 
          onClick={() => setActiveTab('ai')}
          className={'flex-1 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors border-b-2 ' + (
            activeTab === 'ai' ? 'border-primary text-primary bg-primary/5' : 'border-transparent text-muted-foreground hover:text-foreground'
          )}
        >
          <Sparkles className="w-3.5 h-3.5 text-primary" />
          AI Suite
        </button>
      </div>

      {/* Panel Body */}
      <div className="flex-1 overflow-y-auto p-4 space-y-5">
        
        {/* TAB 1: Visual / Video */}
        {activeTab === 'video' && (
          <div className="space-y-4">
            
            {/* Scale Slider */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-semibold text-muted-foreground">Scale & Zoom</span>
                <span className="text-xs font-mono bg-muted px-2 py-0.5 rounded font-bold text-foreground">
                  {selectedClip.scale}%
                </span>
              </div>
              <input 
                type="range" 
                min="20" 
                max="250" 
                value={selectedClip.scale} 
                onChange={(e) => updateClip(selectedClip.id, { scale: parseInt(e.target.value, 10) })}
                className="w-full accent-primary h-1.5"
              />
            </div>

            {/* Opacity Slider */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-semibold text-muted-foreground">Opacity</span>
                <span className="text-xs font-mono bg-muted px-2 py-0.5 rounded font-bold text-foreground">
                  {selectedClip.opacity}%
                </span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="100" 
                value={selectedClip.opacity} 
                onChange={(e) => updateClip(selectedClip.id, { opacity: parseInt(e.target.value, 10) })}
                className="w-full accent-primary h-1.5"
              />
            </div>

            {/* Speed Curve */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-semibold text-muted-foreground flex items-center gap-1">
                  <Gauge className="w-3.5 h-3.5 text-primary" />
                  Speed Curve
                </span>
                <span className="text-xs font-mono bg-muted px-2 py-0.5 rounded font-bold text-foreground">
                  {selectedClip.speed || 1.0}x
                </span>
              </div>
              <div className="grid grid-cols-4 gap-1.5">
                {[0.5, 1.0, 1.5, 2.0].map((spd) => (
                  <button
                    key={spd}
                    onClick={() => updateClip(selectedClip.id, { speed: spd })}
                    className={'py-1 rounded text-xs font-bold border transition-all ' + (
                      (selectedClip.speed || 1.0) === spd
                        ? 'border-primary bg-primary/20 text-primary'
                        : 'border-border/60 text-muted-foreground hover:border-primary/50'
                    )}
                  >
                    {spd}x
                  </button>
                ))}
              </div>
            </div>

            {/* LUT / Color Filter */}
            <div>
              <label className="block text-xs font-semibold text-muted-foreground mb-1.5 flex items-center gap-1">
                <Palette className="w-3.5 h-3.5 text-primary" />
                3D LUT / Color Grade
              </label>
              <select
                value={selectedClip.lut || 'normal'}
                onChange={(e) => updateClip(selectedClip.id, { lut: e.target.value })}
                className="w-full bg-background border border-border/80 rounded-xl px-3 py-2 text-xs text-foreground focus:outline-none focus:border-primary font-sans"
              >
                {LUT_PRESETS.map((lut) => (
                  <option key={lut.id} value={lut.id}>
                    {lut.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Text styling if T1 caption */}
            {isTextTrack && (
              <div className="pt-2 border-t border-border/50 space-y-3">
                <label className="block text-xs font-semibold text-muted-foreground">
                  Kinetic Subtitle Style
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {CAPTION_STYLES.map((cs) => (
                    <button
                      key={cs.id}
                      onClick={() => updateClip(selectedClip.id, { captionStyle: cs.id })}
                      className={'p-2 rounded-xl border text-left text-xs font-bold transition-all flex flex-col gap-1.5 group relative overflow-hidden ' + (
                        (selectedClip.captionStyle || 'hormozi') === cs.id
                          ? 'border-cyan-400 bg-cyan-500/15 text-cyan-300 ring-1 ring-cyan-400/40 shadow-sm'
                          : 'border-border/70 text-muted-foreground hover:border-cyan-500/40 hover:bg-muted/30'
                      )}
                    >
                      <div className="flex items-center justify-between w-full">
                        <span className="text-[11px] font-bold truncate">{cs.name}</span>
                        <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: cs.highlightColor }} />
                      </div>
                      {cs.thumbnail && (
                        <div className="h-10 w-full rounded-lg overflow-hidden bg-black/40 relative">
                          <img src={cs.thumbnail} alt={cs.name} className="w-full h-full object-cover object-center" />
                          <div className="absolute inset-0 bg-black/25" />
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}

          </div>
        )}

        {/* TAB 2: Audio */}
        {activeTab === 'audio' && (
          <div className="space-y-4">
            
            {/* Volume */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-semibold text-muted-foreground">Volume Level</span>
                <span className="text-xs font-mono bg-muted px-2 py-0.5 rounded font-bold text-foreground">
                  {selectedClip.volume || 100}%
                </span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="200" 
                value={selectedClip.volume !== undefined ? selectedClip.volume : 100} 
                onChange={(e) => updateClip(selectedClip.id, { volume: parseInt(e.target.value, 10) })}
                className="w-full accent-primary h-1.5"
              />
            </div>

            {/* One-Click Voice Isolation Toggle */}
            <div className="p-3.5 rounded-xl bg-purple-500/10 border border-purple-500/30 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-purple-400" />
                  <span className="text-xs font-bold text-foreground">Voice Isolation AI</span>
                </div>
                <input 
                  type="checkbox"
                  checked={selectedClip.voiceIsolation}
                  onChange={(e) => updateClip(selectedClip.id, { voiceIsolation: e.target.checked })}
                  className="w-4 h-4 accent-primary rounded cursor-pointer"
                />
              </div>
              <p className="text-[11px] text-muted-foreground">
                Suppresses background room hiss, air conditioning, and street rumble locally for studio quality.
              </p>
            </div>

          </div>
        )}

        {/* TAB 3: AI Suite */}
        {activeTab === 'ai' && (
          <div className="space-y-3">
            
            <button
              onClick={() => {
                setAiModalTab('captions');
                setAiModalOpen(true);
              }}
              className="w-full p-3 rounded-xl border border-border/70 hover:border-primary/60 bg-muted/10 hover:bg-primary/5 transition-all text-left flex items-start gap-3 group"
            >
              <Sparkles className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-bold text-foreground group-hover:text-primary transition-colors">
                  Whisper Kinetic Captions
                </div>
                <div className="text-[11px] text-muted-foreground mt-0.5">
                  Generate Hormozi / MrBeast word-by-word bouncing subtitles offline.
                </div>
              </div>
            </button>

            <button
              onClick={() => {
                setAiModalTab('silence');
                setAiModalOpen(true);
              }}
              className="w-full p-3 rounded-xl border border-border/70 hover:border-orange-500/60 bg-muted/10 hover:bg-orange-500/5 transition-all text-left flex items-start gap-3 group"
            >
              <Scissors className="w-5 h-5 text-orange-400 flex-shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-bold text-foreground group-hover:text-orange-400 transition-colors">
                  Silence & Jump-Cut Removal
                </div>
                <div className="text-[11px] text-muted-foreground mt-0.5">
                  Detect and excise silent pauses (&gt;300ms) for high-retention pacing.
                </div>
              </div>
            </button>

            <button
              onClick={() => {
                setAiModalTab('broll');
                setAiModalOpen(true);
              }}
              className="w-full p-3 rounded-xl border border-border/70 hover:border-cyan-500/60 bg-muted/10 hover:bg-cyan-500/5 transition-all text-left flex items-start gap-3 group"
            >
              <Film className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-bold text-foreground group-hover:text-cyan-400 transition-colors">
                  AI Semantic B-Roll Matcher
                </div>
                <div className="text-[11px] text-muted-foreground mt-0.5">
                  Auto-injects royalty-free Pexels/Pixabay clips based on keywords.
                </div>
              </div>
            </button>

          </div>
        )}

      </div>

    </div>
  );
}
