import React, { useRef, useState, useEffect } from 'react';
import { 
  SplitSquareHorizontal, 
  Trash2, 
  Copy, 
  Scissors, 
  Sparkles, 
  ZoomIn, 
  ZoomOut, 
  Eye, 
  Lock, 
  Volume2, 
  Mic, 
  Type, 
  Film, 
  Layers, 
  Flame 
} from 'lucide-react';
import type { TrackType, ClipItem } from './EditorContext';
import { useEditor } from './EditorContext';

export function Timeline() {
  const { 
    clips, 
    media, 
    currentTime, 
    setCurrentTime, 
    duration, 
    setDuration,
    selectedClipId, 
    setSelectedClipId, 
    updateClip, 
    splitClip, 
    deleteClip, 
    duplicateClip,
    setAiModalOpen,
    setAiModalTab,
    applySilenceRemoval
  } = useEditor();

  const trackRef = useRef<HTMLDivElement>(null);
  const [dragClipId, setDragClipId] = useState<string | null>(null);
  const dragStartXRef = useRef<number>(0);
  const dragStartStartTimeRef = useRef<number>(0);

  // Resize drag state
  const [resizingClipId, setResizingClipId] = useState<string | null>(null);
  const resizeDirectionRef = useRef<'left' | 'right'>('right');
  const resizeStartDurationRef = useRef<number>(0);

  // Keyboard Shortcuts: S to Split, Delete/Backspace to delete
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;

      if (e.key === 's' || e.key === 'S') {
        if (selectedClipId) {
          splitClip(selectedClipId, currentTime);
        }
      } else if (e.key === 'Delete' || e.key === 'Backspace') {
        if (selectedClipId) {
          deleteClip(selectedClipId);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedClipId, currentTime, splitClip, deleteClip]);

  const handleTimelineClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!trackRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickRatio = Math.max(0, Math.min(1, clickX / rect.width));
    setCurrentTime(clickRatio * duration);
  };

  // Drag Clip Logic
  const handleClipPointerDown = (e: React.PointerEvent<HTMLDivElement>, clipId: string, startTime: number) => {
    e.stopPropagation();
    setSelectedClipId(clipId);
    setDragClipId(clipId);
    dragStartXRef.current = e.clientX;
    dragStartStartTimeRef.current = startTime;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handleClipPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragClipId && trackRef.current) {
      const deltaX = e.clientX - dragStartXRef.current;
      const trackWidth = trackRef.current.clientWidth;
      const deltaTime = (deltaX / trackWidth) * duration;
      
      let newStartTime = dragStartStartTimeRef.current + deltaTime;
      if (newStartTime < 0) newStartTime = 0;
      
      updateClip(dragClipId, { startTime: newStartTime });
    } else if (resizingClipId && trackRef.current) {
      const deltaX = e.clientX - dragStartXRef.current;
      const trackWidth = trackRef.current.clientWidth;
      const deltaTime = (deltaX / trackWidth) * duration;

      if (resizeDirectionRef.current === 'right') {
        let newDuration = Math.max(0.5, resizeStartDurationRef.current + deltaTime);
        updateClip(resizingClipId, { duration: newDuration });
      }
    }
  };

  const handleClipPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragClipId) {
      setDragClipId(null);
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    if (resizingClipId) {
      setResizingClipId(null);
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const getMediaName = (clip: ClipItem) => {
    if (clip.track === 'T1') return clip.captionText || 'Kinetic Captions';
    const item = media.find(m => m.id === clip.mediaId);
    return item ? item.name : 'Clip';
  };

  const tracks: { id: TrackType; name: string; icon: React.ReactNode; color: string; bg: string; height: string }[] = [
    { id: 'T1', name: 'T1 (Captions)', icon: <Type className="w-3.5 h-3.5 text-amber-400" />, color: 'border-amber-400/80 bg-amber-400/20 text-amber-200', bg: 'bg-amber-950/10', height: 'h-12' },
    { id: 'V2', name: 'V2 (B-Roll)', icon: <Layers className="w-3.5 h-3.5 text-purple-400" />, color: 'border-purple-400/80 bg-purple-400/20 text-purple-200', bg: 'bg-purple-950/10', height: 'h-14' },
    { id: 'V1', name: 'V1 (Primary)', icon: <Film className="w-3.5 h-3.5 text-blue-400" />, color: 'border-blue-400/80 bg-blue-400/20 text-blue-200', bg: 'bg-blue-950/10', height: 'h-16' },
    { id: 'A1', name: 'A1 (Voice)', icon: <Mic className="w-3.5 h-3.5 text-emerald-400" />, color: 'border-emerald-400/80 bg-emerald-400/20 text-emerald-200', bg: 'bg-emerald-950/10', height: 'h-12' },
    { id: 'A2', name: 'A2 (Music)', icon: <Volume2 className="w-3.5 h-3.5 text-cyan-400" />, color: 'border-cyan-400/80 bg-cyan-400/20 text-cyan-200', bg: 'bg-cyan-950/10', height: 'h-12' },
  ];

  return (
    <div className="flex h-full w-full flex-col bg-background border-t border-border select-none">
      
      {/* Timeline Toolbar */}
      <div className="h-10 border-b border-border/50 flex items-center justify-between px-4 bg-muted/15 z-30">
        <div className="flex items-center gap-2">
          
          {/* Split (Cut) Button */}
          <button 
            onClick={() => selectedClipId && splitClip(selectedClipId, currentTime)}
            disabled={!selectedClipId}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-border/60 text-xs font-semibold text-foreground hover:bg-muted transition-colors disabled:opacity-40"
            title="Split Clip at Playhead (Hotkey: S)"
          >
            <Scissors className="w-3.5 h-3.5 text-primary" />
            <span>Split</span>
            <kbd className="text-[9px] font-mono bg-muted px-1 rounded text-muted-foreground">S</kbd>
          </button>

          {/* Delete Button */}
          <button 
            onClick={() => selectedClipId && deleteClip(selectedClipId)}
            disabled={!selectedClipId}
            className="p-1.5 rounded-lg border border-border/60 text-muted-foreground hover:text-red-400 hover:border-red-500/50 hover:bg-red-500/10 transition-colors disabled:opacity-40"
            title="Delete Selected Clip (Hotkey: Del)"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>

          {/* Duplicate Button */}
          <button 
            onClick={() => selectedClipId && duplicateClip(selectedClipId)}
            disabled={!selectedClipId}
            className="p-1.5 rounded-lg border border-border/60 text-muted-foreground hover:text-foreground hover:bg-muted transition-colors disabled:opacity-40"
            title="Duplicate Clip"
          >
            <Copy className="w-3.5 h-3.5" />
          </button>

          <div className="w-px h-4 bg-border/60 mx-1" />

          {/* Silence Cut AI Shortcut */}
          <button
            onClick={() => {
              setAiModalTab('silence');
              setAiModalOpen(true);
            }}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-orange-500/15 border border-orange-500/30 text-orange-400 hover:bg-orange-500/25 text-xs font-semibold transition-colors"
          >
            <Flame className="w-3.5 h-3.5" />
            <span>Remove Silences</span>
          </button>

          {/* Auto-Captions Shortcut */}
          <button
            onClick={() => {
              setAiModalTab('captions');
              setAiModalOpen(true);
            }}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-primary/15 border border-primary/30 text-primary hover:bg-primary/25 text-xs font-semibold transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Whisper Captions</span>
          </button>

        </div>

        {/* Zoom Controls */}
        <div className="flex items-center gap-2 text-muted-foreground">
          <ZoomOut className="w-3.5 h-3.5" />
          <input 
            type="range" 
            min="15" 
            max="90" 
            value={duration} 
            onChange={(e) => setDuration(parseInt(e.target.value, 10))}
            className="w-24 accent-primary h-1"
            title="Timeline Zoom Duration"
          />
          <ZoomIn className="w-3.5 h-3.5" />
          <span className="text-[10px] font-mono text-muted-foreground ml-1">{duration}s view</span>
        </div>
      </div>

      {/* Tracks Container */}
      <div className="flex-1 flex overflow-hidden relative">
        
        {/* Track Headers (Left Sidebar) */}
        <div className="w-40 flex-shrink-0 bg-muted/25 border-r border-border/60 flex flex-col z-20">
          {/* Time Ruler space */}
          <div className="h-7 border-b border-border/50 flex items-center px-3 text-[10px] font-mono text-muted-foreground font-bold">
            TRACKS
          </div>

          {tracks.map((t) => (
            <div key={t.id} className={t.height + ' border-b border-border/40 flex items-center px-3 justify-between group'}>
              <div className="flex items-center gap-2">
                {t.icon}
                <span className="text-xs font-bold text-foreground font-mono">{t.name}</span>
              </div>
              <div className="flex items-center gap-1.5 text-muted-foreground opacity-40 group-hover:opacity-100 transition-opacity">
                <Eye className="w-3 h-3 cursor-pointer hover:text-foreground" />
                <Lock className="w-3 h-3 cursor-pointer hover:text-foreground" />
              </div>
            </div>
          ))}
        </div>

        {/* Tracks Grid Area */}
        <div 
          className="flex-1 bg-black/25 relative overflow-x-auto overflow-y-auto" 
          onClick={handleTimelineClick} 
          ref={trackRef}
        >
          {/* Time Ruler */}
          <div className="h-7 border-b border-border/50 flex items-end select-none relative z-10 pointer-events-none">
            {[...Array(Math.floor(duration))].map((_, i) => (
              <div key={i} className="absolute border-l border-border/30 h-2" style={{ left: ((i / duration) * 100) + '%' }}>
                {i % 2 === 0 && (
                  <span className="absolute -top-4 -left-3 text-[9px] text-muted-foreground font-mono">
                    00:{String(i).padStart(2, '0')}s
                  </span>
                )}
              </div>
            ))}
          </div>

          {/* Dynamic Tracks Render */}
          {tracks.map((t) => (
            <div key={t.id} className={t.height + ' ' + t.bg + ' border-b border-border/30 relative py-1'}>
              {clips.filter(c => c.track === t.id).map(clip => (
                <div 
                  key={clip.id}
                  onPointerDown={(e) => handleClipPointerDown(e, clip.id, clip.startTime)}
                  onPointerMove={handleClipPointerMove}
                  onPointerUp={handleClipPointerUp}
                  onPointerCancel={handleClipPointerUp}
                  className={'absolute h-full top-0 bottom-0 rounded-lg flex items-center px-2 group border cursor-grab active:cursor-grabbing transition-all ' + (
                    selectedClipId === clip.id 
                      ? 'border-white shadow-[0_0_0_2px_rgba(255,255,255,0.7)] z-20 ' + t.color
                      : t.color
                  )}
                  style={{
                    left: ((clip.startTime / duration) * 100) + '%',
                    width: Math.max(2, (clip.duration / duration) * 100) + '%'
                  }}
                >
                  <div className="w-full h-full flex flex-col justify-between py-1 overflow-hidden pointer-events-none">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold truncate max-w-[85%]">
                        {getMediaName(clip)}
                      </span>
                      {clip.voiceIsolation && (
                        <span className="text-[8px] bg-emerald-500/40 text-emerald-200 px-1 rounded font-mono">Denoise</span>
                      )}
                    </div>
                    
                    {/* Simulated Waveform or Stripes */}
                    {t.id.startsWith('A') ? (
                      <svg className="w-full h-4 opacity-50" preserveAspectRatio="none" viewBox="0 0 100 20">
                        <path d="M0,10 Q10,2 20,10 T40,10 T60,10 T80,10 T100,10" stroke="currentColor" fill="none" strokeWidth="2" />
                      </svg>
                    ) : (
                      <div className="w-full flex gap-1 overflow-hidden opacity-30">
                        {[...Array(8)].map((_, i) => <div key={i} className="flex-1 bg-white/40 h-4 rounded-sm" />)}
                      </div>
                    )}
                  </div>

                  {/* Left & Right Trim Handles */}
                  <div 
                    className="absolute left-0 top-0 bottom-0 w-2 bg-transparent hover:bg-white/40 cursor-ew-resize rounded-l-md" 
                    onPointerDown={(e) => {
                      e.stopPropagation();
                      setSelectedClipId(clip.id);
                      setResizingClipId(clip.id);
                      resizeDirectionRef.current = 'left';
                    }}
                  />
                  <div 
                    className="absolute right-0 top-0 bottom-0 w-2 bg-transparent hover:bg-white/40 cursor-ew-resize rounded-r-md" 
                    onPointerDown={(e) => {
                      e.stopPropagation();
                      setSelectedClipId(clip.id);
                      setResizingClipId(clip.id);
                      resizeDirectionRef.current = 'right';
                      dragStartXRef.current = e.clientX;
                      resizeStartDurationRef.current = clip.duration;
                    }}
                  />
                </div>
              ))}
            </div>
          ))}

          {/* Red Playhead Line */}
          <div 
            className="absolute top-0 bottom-0 z-30 pointer-events-none transition-all duration-75"
            style={{ left: ((currentTime / duration) * 100) + '%' }}
          >
            <div className="w-3.5 h-3.5 bg-red-500 rounded-sm -ml-1.5 cursor-ew-resize pointer-events-auto shadow-md"></div>
            <div className="w-0.5 h-full bg-red-500 shadow-sm"></div>
          </div>

        </div>

      </div>

    </div>
  );
}
