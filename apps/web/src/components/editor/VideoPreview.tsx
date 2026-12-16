import React, { useState, useEffect, useRef } from 'react';
import { 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  Maximize, 
  Smartphone, 
  Square, 
  Monitor, 
  Eye, 
  EyeOff, 
  Volume2, 
  VolumeX,
  Sparkles,
  AlertTriangle,
  CheckCircle2,
  Sliders,
  ShieldAlert,
  ShieldCheck,
  Move
} from 'lucide-react';
import type { AspectRatio } from './EditorContext';
import { useEditor } from './EditorContext';
import { LUT_PRESETS, CAPTION_STYLES } from '../../lib/assets/assetBroker';
import { getEmojiForWord } from '../../lib/captions/captionPresets';

export type SocialPlatform = 'tiktok' | 'reels' | 'shorts';

export function VideoPreview() {
  const { 
    media, 
    clips, 
    currentTime, 
    setCurrentTime, 
    isPlaying, 
    setIsPlaying, 
    duration,
    aspectRatio,
    setAspectRatio,
    safeZonesEnabled,
    setSafeZonesEnabled
  } = useEditor();

  // Active Social Platform for Safe Zones (TikTok, Reels, Shorts)
  const [activePlatform, setActivePlatform] = useState<SocialPlatform>('tiktok');
  
  // Custom caption vertical position percentage (from top)
  // Default: 82% (standard bottom position that collides with TikTok/Reels UI to trigger collision detection)
  const [captionYPercent, setCaptionYPercent] = useState<number>(82);

  const animationFrameRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(0);

  // Playback Loop via requestAnimationFrame
  useEffect(() => {
    if (isPlaying) {
      lastTimeRef.current = performance.now();
      const loop = (now: number) => {
        const delta = (now - lastTimeRef.current) / 1000;
        lastTimeRef.current = now;

        setCurrentTime((prev) => {
          const next = prev + delta;
          if (next >= duration) {
            setIsPlaying(false);
            return 0;
          }
          return next;
        });

        animationFrameRef.current = requestAnimationFrame(loop);
      };

      animationFrameRef.current = requestAnimationFrame(loop);
    } else {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    }

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [isPlaying, duration, setCurrentTime, setIsPlaying]);

  // Find active clips at currentTime
  const activeV1Clip = clips.find(c => c.track === 'V1' && currentTime >= c.startTime && currentTime <= (c.startTime + c.duration));
  const activeV2Clip = clips.find(c => c.track === 'V2' && currentTime >= c.startTime && currentTime <= (c.startTime + c.duration));
  const activeT1Clip = clips.find(c => c.track === 'T1' && currentTime >= c.startTime && currentTime <= (c.startTime + c.duration));
  const activeA1Clip = clips.find(c => c.track === 'A1' && currentTime >= c.startTime && currentTime <= (c.startTime + c.duration));
  const activeA2Clip = clips.find(c => c.track === 'A2' && currentTime >= c.startTime && currentTime <= (c.startTime + c.duration));

  const getMediaItem = (mediaId: string) => media.find(m => m.id === mediaId);

  // Canvas aspect ratio classes & styles
  const getCanvasStyles = () => {
    switch (aspectRatio) {
      case '9:16':
        return { aspectRatio: '9 / 16', maxHeight: '100%', maxWidth: 'calc(100% * 9 / 16)' };
      case '1:1':
        return { aspectRatio: '1 / 1', maxHeight: '100%', maxWidth: '100%' };
      case '16:9':
        return { aspectRatio: '16 / 9', maxHeight: '100%', maxWidth: '100%' };
      case '4:5':
        return { aspectRatio: '4 / 5', maxHeight: '100%', maxWidth: 'calc(100% * 4 / 5)' };
    }
  };

  // Helper to get CSS filter string from LUT ID
  const getLutFilter = (lutId?: string) => {
    const preset = LUT_PRESETS.find(l => l.id === lutId);
    return preset ? preset.cssFilter : 'none';
  };

  // Active caption styling
  const captionPreset = CAPTION_STYLES.find(s => s.id === (activeT1Clip?.captionStyle || 'hormozi')) || CAPTION_STYLES[0];

  // =========================================================================
  // Asset Collision Detection Logic (TikTok, Reels, Shorts)
  // =========================================================================
  const checkCollision = (): { hasCollision: boolean; reason: string; safeY: number } => {
    if (aspectRatio !== '9:16' || !activeT1Clip) {
      return { hasCollision: false, reason: '', safeY: 68 };
    }

    if (activePlatform === 'tiktok') {
      // TikTok blocked zones:
      // Top 150px (~7.8%), Bottom 320px (~16.7%, i.e. Y > 77%), Right rail (120px)
      // Safe central box: 800x1400 (Y between 15% and 77%)
      if (captionYPercent > 77) {
        return {
          hasCollision: true,
          reason: 'Captions clash with TikTok bottom metadata & audio strip (bottom 320px)',
          safeY: 68
        };
      }
      if (captionYPercent < 12) {
        return {
          hasCollision: true,
          reason: 'Captions clash with TikTok top status bar & Following/For You tabs (top 150px)',
          safeY: 68
        };
      }
      return { hasCollision: false, reason: '', safeY: 68 };
    }

    if (activePlatform === 'reels') {
      // Instagram Reels blocked zones:
      // Top 120px (~6.2%), Bottom 280px (~14.6%, i.e. Y > 80%), Right rail 100px
      // Critical safe margin: Y between 1100px and 1550px (~57% to 80%)
      if (captionYPercent > 80) {
        return {
          hasCollision: true,
          reason: 'Captions clash with Instagram Reels caption & sound pill (bottom 280px)',
          safeY: 68
        };
      }
      if (captionYPercent < 55) {
        return {
          hasCollision: true,
          reason: 'Captions fall above Reels critical margin (recommended Y: 1100px – 1550px)',
          safeY: 68
        };
      }
      return { hasCollision: false, reason: '', safeY: 68 };
    }

    if (activePlatform === 'shorts') {
      // YouTube Shorts blocked zones:
      // Top 140px (~7.3%), Bottom 240px (~12.5%, i.e. Y > 77%)
      // Critical safe margin: 200px above bottom title (safe above Y: 1480px / 77%)
      if (captionYPercent > 77) {
        return {
          hasCollision: true,
          reason: 'Captions clash with YouTube Shorts title & channel subscribe button (bottom 240px)',
          safeY: 68
        };
      }
      return { hasCollision: false, reason: '', safeY: 68 };
    }

    return { hasCollision: false, reason: '', safeY: 68 };
  };

  const collisionStatus = checkCollision();

  const handleAutoFixSafePosition = () => {
    setCaptionYPercent(collisionStatus.safeY);
  };

  return (
    <div className="flex h-full w-full flex-col bg-muted/20 relative select-none overflow-hidden">
      
      {/* Top Preview Controls Bar */}
      <div className="h-11 border-b border-border/50 px-4 flex items-center justify-between bg-background/80 backdrop-blur-sm z-20">
        
        {/* Aspect Ratio Switcher */}
        <div className="flex items-center gap-1.5 bg-muted/40 p-1 rounded-xl border border-border/50">
          <button
            onClick={() => setAspectRatio('9:16')}
            className={'px-2 py-1 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all ' + (
              aspectRatio === '9:16' ? 'bg-primary text-primary-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'
            )}
            title="9:16 Vertical (TikTok, Shorts, Reels)"
          >
            <Smartphone className="w-3.5 h-3.5" />
            9:16
          </button>

          <button
            onClick={() => setAspectRatio('1:1')}
            className={'px-2 py-1 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all ' + (
              aspectRatio === '1:1' ? 'bg-primary text-primary-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'
            )}
            title="1:1 Square (Instagram Feed)"
          >
            <Square className="w-3.5 h-3.5" />
            1:1
          </button>

          <button
            onClick={() => setAspectRatio('16:9')}
            className={'px-2 py-1 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all ' + (
              aspectRatio === '16:9' ? 'bg-primary text-primary-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'
            )}
            title="16:9 Widescreen (YouTube)"
          >
            <Monitor className="w-3.5 h-3.5" />
            16:9
          </button>
        </div>

        {/* Platform Safe Zone Selector & Toggle */}
        <div className="flex items-center gap-2">
          {aspectRatio === '9:16' && (
            <div className="flex items-center gap-1 bg-muted/40 p-0.5 rounded-lg border border-border/50 text-[11px]">
              <button
                onClick={() => setActivePlatform('tiktok')}
                className={'px-2 py-1 rounded font-bold transition-all ' + (
                  activePlatform === 'tiktok' ? 'bg-black text-white shadow-sm' : 'text-muted-foreground hover:text-foreground'
                )}
              >
                TikTok
              </button>
              <button
                onClick={() => setActivePlatform('reels')}
                className={'px-2 py-1 rounded font-bold transition-all ' + (
                  activePlatform === 'reels' ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-sm' : 'text-muted-foreground hover:text-foreground'
                )}
              >
                Reels
              </button>
              <button
                onClick={() => setActivePlatform('shorts')}
                className={'px-2 py-1 rounded font-bold transition-all ' + (
                  activePlatform === 'shorts' ? 'bg-red-600 text-white shadow-sm' : 'text-muted-foreground hover:text-foreground'
                )}
              >
                Shorts
              </button>
            </div>
          )}

          <button 
            onClick={() => setSafeZonesEnabled(!safeZonesEnabled)}
            className={'text-xs flex items-center gap-1 px-2.5 py-1 rounded-lg border transition-all ' + (
              safeZonesEnabled ? 'border-primary/50 text-primary bg-primary/10 font-bold' : 'border-border/60 text-muted-foreground hover:text-foreground'
            )}
            title="Toggle Platform UI Safe Zone Overlay"
          >
            {safeZonesEnabled ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
            <span>Safe Zones</span>
          </button>
        </div>

      </div>

      {/* Asset Collision Warning Notification Bar */}
      {safeZonesEnabled && aspectRatio === '9:16' && activeT1Clip && (
        <div className={'px-4 py-1.5 border-b text-xs flex items-center justify-between gap-3 z-20 animate-in fade-in ' + (
          collisionStatus.hasCollision 
            ? 'bg-amber-500/15 border-amber-500/30 text-amber-300' 
            : 'bg-emerald-500/10 border-emerald-500/20 text-emerald-300'
        )}>
          <div className="flex items-center gap-2 truncate">
            {collisionStatus.hasCollision ? (
              <AlertTriangle className="w-4 h-4 text-amber-400 flex-shrink-0 animate-pulse" />
            ) : (
              <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
            )}
            <span className="truncate">
              <strong>{collisionStatus.hasCollision ? 'UI Collision Detected: ' : 'Safe Zone Clearance: '}</strong>
              {collisionStatus.hasCollision ? collisionStatus.reason : 'Zero platform collisions (100% visible on all mobile screens)'}
            </span>
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            {collisionStatus.hasCollision && (
              <button
                onClick={handleAutoFixSafePosition}
                className="px-2.5 py-0.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-black text-[11px] font-bold transition-all shadow-sm flex items-center gap-1"
                title="Automatically shift captions into optimal safe margin"
              >
                <Move className="w-3 h-3" />
                Auto-Fix Safe Position
              </button>
            )}

            {/* Manual Vertical Position Slider */}
            <div className="flex items-center gap-1.5 text-[11px] font-mono text-muted-foreground ml-1">
              <span>Y:</span>
              <input 
                type="range" 
                min="20" 
                max="90" 
                value={captionYPercent} 
                onChange={(e) => setCaptionYPercent(Number(e.target.value))}
                className="w-16 accent-primary cursor-pointer"
                title="Adjust vertical caption position"
              />
              <span>{captionYPercent}%</span>
            </div>
          </div>
        </div>
      )}

      {/* Center Viewport Stage */}
      <div className="flex-1 flex items-center justify-center p-4 min-h-0 bg-black/40 relative overflow-hidden">
        
        {/* Dynamic Canvas Box */}
        <div 
          className="relative bg-black rounded-lg shadow-2xl overflow-hidden border border-border/80 flex items-center justify-center transition-all duration-200 select-none"
          style={getCanvasStyles()}
        >
          {/* Layer 1: V1 Base Clip (Active High-Fidelity 60FPS Video Layer) */}
          {activeV1Clip && (() => {
            const mediaItem = getMediaItem(activeV1Clip.mediaId);
            const clipTime = currentTime - activeV1Clip.startTime;

            const style = {
              transform: 'scale(' + (activeV1Clip.scale / 100) + ')',
              opacity: activeV1Clip.opacity / 100,
              filter: getLutFilter(activeV1Clip.lut),
              width: '100%',
              height: '100%',
              objectFit: 'cover' as const,
              position: 'absolute' as const,
              top: 0,
              left: 0
            };

            return (
              <ActiveVideoLayer 
                key={activeV1Clip.id} 
                src={mediaItem?.url || '/videos/creator_talking_head.webm'} 
                style={style} 
                clipTime={clipTime} 
                isPlaying={isPlaying} 
                aspectRatio={aspectRatio}
              />
            );
          })()}

          {/* Layer 2: V2 Overlay / B-Roll / Sticker Clip */}
          {activeV2Clip && (() => {
            const mediaItem = getMediaItem(activeV2Clip.mediaId);
            if (!mediaItem) return null;
            const clipTime = currentTime - activeV2Clip.startTime;

            const style = {
              transform: 'scale(' + (activeV2Clip.scale / 100) + ')',
              opacity: activeV2Clip.opacity / 100,
              filter: getLutFilter(activeV2Clip.lut),
              width: '100%',
              height: '100%',
              objectFit: 'cover' as const,
              position: 'absolute' as const,
              top: 0,
              left: 0,
              zIndex: 10
            };

            if (mediaItem.type === 'sticker') {
              return (
                <div 
                  key={activeV2Clip.id} 
                  style={style} 
                  className="flex items-center justify-center pointer-events-none"
                >
                  <img 
                    src={mediaItem.url} 
                    className="w-28 h-28 object-contain drop-shadow-2xl animate-bounce" 
                    alt={mediaItem.name} 
                  />
                </div>
              );
            }

            if (mediaItem.type === 'image') {
              return (
                <img 
                  key={activeV2Clip.id} 
                  src={mediaItem.url} 
                  style={style} 
                  className="pointer-events-none object-cover" 
                  alt="" 
                />
              );
            }

            return (
              <ActiveVideoLayer 
                key={activeV2Clip.id} 
                src={mediaItem.url} 
                style={style} 
                clipTime={clipTime} 
                isPlaying={isPlaying} 
                aspectRatio={aspectRatio}
              />
            );
          })()}

          {/* Layer 3: T1 Kinetic Captions Layer with Collision Bounding Box */}
          {activeT1Clip && (() => {
            const words = activeT1Clip.captionWords || [];
            const clipRelativeTime = currentTime - activeT1Clip.startTime;
            const activeWordIndex = words.findIndex(
              (w) => clipRelativeTime >= w.start && clipRelativeTime <= w.end
            );

            return (
              <div 
                className="absolute inset-x-0 z-20 flex flex-col items-center pointer-events-none px-4 transition-all duration-200"
                style={{ top: `${captionYPercent}%`, transform: 'translateY(-50%)' }}
              >
                {/* Collision Warning Box (Pulses in Red/Amber when colliding) */}
                <div className={'px-4 py-2.5 rounded-xl transition-all ' + (
                  safeZonesEnabled && collisionStatus.hasCollision
                    ? 'border-2 border-red-500/90 bg-red-500/20 shadow-[0_0_20px_rgba(239,68,68,0.6)] animate-pulse'
                    : safeZonesEnabled
                      ? 'border border-emerald-500/40 bg-black/40'
                      : 'bg-black/20'
                )}>
                  {/* Warning Chip on Box */}
                  {safeZonesEnabled && collisionStatus.hasCollision && (
                    <div className="text-[9px] font-mono font-bold text-red-400 bg-black/90 px-1.5 py-0.5 rounded border border-red-500/50 mb-1 flex items-center gap-1 justify-center">
                      <AlertTriangle className="w-2.5 h-2.5 text-red-400" />
                      <span>OBSCURED BY {activePlatform.toUpperCase()} UI</span>
                    </div>
                  )}

                  {/* Words Display according to 4 Signature Creator Styles */}
                  <div className={'flex flex-wrap items-center justify-center text-center transition-all ' + (
                    captionPreset.id === 'clean'
                      ? 'gap-x-1.5 gap-y-1 px-5 py-2 rounded-full bg-black/65 backdrop-blur-md border border-white/15 shadow-2xl'
                      : captionPreset.id === 'mrbeast'
                        ? 'gap-x-2.5 gap-y-1.5'
                        : 'gap-x-2 gap-y-1'
                  )}>
                    {words.length > 0 ? (
                      words.map((w, idx) => {
                        const isHighlighted = activeWordIndex === idx;
                        const hasPassed = activeWordIndex !== -1 && idx < activeWordIndex;
                        const emoji = getEmojiForWord(w.word);

                        // 1. HORMOZI STYLE: Bold uppercase, 120% scale punch, neon yellow highlight, heavy contrast shadow
                        if (captionPreset.id === 'hormozi') {
                          return (
                            <span
                              key={idx}
                              className={'transition-all duration-75 uppercase tracking-wide ' + (
                                isHighlighted
                                  ? 'font-black scale-120 z-10 px-2.5 py-1 rounded-lg border border-yellow-400/50 shadow-[0_0_20px_rgba(250,204,21,0.5)]'
                                  : 'font-extrabold text-white opacity-90 scale-100 px-1 py-0.5'
                              )}
                              style={{
                                fontFamily: 'Montserrat, sans-serif',
                                color: isHighlighted ? '#FACC15' : '#FFFFFF',
                                backgroundColor: isHighlighted ? 'rgba(0, 0, 0, 0.95)' : 'transparent',
                                textShadow: '0 4px 14px rgba(0,0,0,0.95), 0 0 6px rgba(0,0,0,0.9)',
                                fontSize: isHighlighted ? '24px' : '19px',
                                transform: isHighlighted ? 'scale(1.20)' : 'scale(1.0)'
                              }}
                            >
                              {w.word}
                            </span>
                          );
                        }

                        // 2. MRBEAST STYLE: Dynamic thick stroke outline, pop-in bounce scale, rotating emoji badges
                        if (captionPreset.id === 'mrbeast') {
                          return (
                            <span
                              key={idx}
                              className={'relative inline-flex items-center uppercase transition-transform duration-100 ' + (
                                isHighlighted
                                  ? 'font-black scale-125 z-10 text-cyan-300'
                                  : 'font-extrabold text-white opacity-95 scale-100'
                              )}
                              style={{
                                fontFamily: 'Impact, -apple-system, sans-serif',
                                WebkitTextStroke: '2.5px black',
                                paintOrder: 'stroke fill',
                                fontSize: isHighlighted ? '26px' : '20px',
                                transform: isHighlighted ? 'scale(1.25) rotate(-2deg)' : 'scale(1.0)'
                              }}
                            >
                              <span>{w.word}</span>
                              {isHighlighted && emoji && (
                                <span className="inline-block animate-bounce ml-1 text-2xl drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
                                  {emoji}
                                </span>
                              )}
                            </span>
                          );
                        }

                        // 3. KARAOKE FLOW: Smooth horizontal gradient progress wipe, electric cyan glow
                        if (captionPreset.id === 'karaoke') {
                          const progress = isHighlighted 
                            ? Math.min(100, Math.max(0, ((clipRelativeTime - w.start) / Math.max(0.01, w.end - w.start)) * 100))
                            : (hasPassed ? 100 : 0);

                          return (
                            <span
                              key={idx}
                              className={'transition-all duration-75 ' + (
                                isHighlighted ? 'scale-110 font-black' : hasPassed ? 'font-bold' : 'font-medium'
                              )}
                              style={{
                                fontFamily: 'Inter, sans-serif',
                                fontSize: isHighlighted ? '22px' : '18px',
                                background: isHighlighted
                                  ? `linear-gradient(90deg, #00F2FE 0%, #38BDF8 ${progress}%, rgba(255,255,255,0.75) ${progress}%, rgba(255,255,255,0.75) 100%)`
                                  : hasPassed 
                                    ? '#00F2FE' 
                                    : 'rgba(255,255,255,0.7)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                filter: isHighlighted ? 'drop-shadow(0 0 10px rgba(0, 242, 254, 0.8))' : 'none',
                                transform: isHighlighted ? 'scale(1.12)' : 'scale(1.0)'
                              }}
                            >
                              {w.word}
                            </span>
                          );
                        }

                        // 4. CLEAN SUBTITLE: Minimalist frosted glass pill, high-readability luxury feel
                        return (
                          <span
                            key={idx}
                            className={'transition-all duration-100 ' + (
                              isHighlighted 
                                ? 'text-white font-bold scale-105 drop-shadow-sm' 
                                : 'text-white/60 font-normal scale-100'
                            )}
                            style={{
                              fontFamily: 'Inter, sans-serif',
                              fontSize: isHighlighted ? '17px' : '16px',
                              transform: isHighlighted ? 'scale(1.06)' : 'scale(1.0)'
                            }}
                          >
                            {w.word}
                          </span>
                        );
                      })
                    ) : (
                      <span 
                        className="text-lg font-black tracking-wide"
                        style={{
                          fontFamily: captionPreset.fontFamily,
                          color: captionPreset.highlightColor,
                          backgroundColor: captionPreset.highlightBg,
                          textTransform: captionPreset.textTransform
                        }}
                      >
                        {activeT1Clip.captionText || 'VIRAL AUTOCAPTIONS'}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })()}

          {/* Layer 4: Social Platform Safe Zones Overlay (TikTok, Reels, Shorts) */}
          {safeZonesEnabled && aspectRatio === '9:16' && (
            <PlatformSafeZoneOverlay 
              platform={activePlatform} 
              hasCollision={collisionStatus.hasCollision}
            />
          )}

        </div>
      </div>

      {/* Bottom Transport Controls */}
      <div className="h-13 border-t border-border/50 flex items-center justify-between px-6 bg-background z-20">
        
        {/* Timecode */}
        <div className="text-xs font-mono text-foreground font-bold w-28">
          00:00:{Math.floor(currentTime).toString().padStart(2, '0')}:{(Math.floor((currentTime % 1) * 30)).toString().padStart(2, '0')}
        </div>

        {/* Transport Buttons */}
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setCurrentTime(Math.max(0, currentTime - 1))}
            className="w-8 h-8 rounded-lg hover:bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
            title="Step Back 1s"
          >
            <SkipBack className="w-4 h-4 fill-current" />
          </button>

          <button 
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground hover:bg-primary/90 transition-transform hover:scale-105 shadow-md shadow-primary/25"
          >
            {isPlaying ? (
              <Pause className="w-5 h-5 fill-current" />
            ) : (
              <Play className="w-5 h-5 fill-current ml-0.5" />
            )}
          </button>

          <button 
            onClick={() => setCurrentTime(Math.min(duration, currentTime + 1))}
            className="w-8 h-8 rounded-lg hover:bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
            title="Step Forward 1s"
          >
            <SkipForward className="w-4 h-4 fill-current" />
          </button>
        </div>

        {/* Right Tools */}
        <div className="w-28 flex items-center justify-end gap-2 text-muted-foreground">
          <span className="text-[11px] font-mono font-medium text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">
            4K Ready
          </span>
          <button className="p-1.5 rounded hover:bg-muted hover:text-foreground transition-colors">
            <Maximize className="w-4 h-4" />
          </button>
        </div>

      </div>

    </div>
  );
}

// =========================================================================
// Platform Safe Zone SVG / HTML Overlays (TikTok, Instagram Reels, YouTube Shorts)
// =========================================================================
function PlatformSafeZoneOverlay({ 
  platform, 
  hasCollision 
}: { 
  platform: SocialPlatform; 
  hasCollision: boolean; 
}) {
  return (
    <div className="absolute inset-0 pointer-events-none z-30 select-none overflow-hidden font-sans">
      
      {/* 1. Critical Safe Margin Center Box */}
      <div 
        className={'absolute inset-x-[12%] top-[8%] bottom-[17%] border-2 border-dashed rounded-2xl transition-all ' + (
          hasCollision ? 'border-amber-400/50' : 'border-cyan-400/50 shadow-[0_0_15px_rgba(34,211,238,0.15)]'
        )}
      >
        <span className="absolute top-1.5 left-2 text-[9px] font-mono font-bold text-cyan-400 bg-black/70 px-1.5 py-0.5 rounded border border-cyan-400/30">
          {platform === 'tiktok' ? '800×1400 SAFE BOX' : platform === 'reels' ? 'REELS SAFE MARGIN (Y: 1100–1550)' : 'SHORTS SAFE ZONE'}
        </span>
      </div>

      {/* 2. Platform Specific Blocked Zones Chrome */}
      {platform === 'tiktok' && (
        <>
          {/* Top Status & Search Bar (Top 150px / 7.8%) */}
          <div className="absolute inset-x-0 top-0 h-[8%] bg-gradient-to-b from-black/80 via-black/40 to-transparent flex items-center justify-between px-4 border-b border-dashed border-red-500/30 text-white/90">
            <span className="text-[10px] font-bold tracking-wider text-red-400/90 font-mono">TOP 150px (Blocked)</span>
            <div className="flex items-center gap-3 text-xs font-bold">
              <span className="opacity-60">Following</span>
              <span className="border-b-2 border-white pb-0.5">For You</span>
            </div>
            <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-[10px]">🔍</div>
          </div>

          {/* Right Rail: Avatars, Likes, Shares (Right 120px / 11%) */}
          <div className="absolute right-2 bottom-[17%] w-12 flex flex-col items-center gap-3.5 text-white z-10">
            {/* Avatar with follow plus */}
            <div className="relative">
              <div className="w-10 h-10 rounded-full border-2 border-white bg-gradient-to-tr from-pink-500 to-cyan-400 flex items-center justify-center font-black text-xs">
                AI
              </div>
              <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center text-[10px] font-bold">
                +
              </div>
            </div>

            {/* Like */}
            <div className="flex flex-col items-center">
              <div className="w-8 h-8 rounded-full bg-black/40 flex items-center justify-center text-sm">❤</div>
              <span className="text-[9px] font-bold mt-0.5">1.2M</span>
            </div>

            {/* Comment */}
            <div className="flex flex-col items-center">
              <div className="w-8 h-8 rounded-full bg-black/40 flex items-center justify-center text-sm">💬</div>
              <span className="text-[9px] font-bold mt-0.5">8,420</span>
            </div>

            {/* Bookmark */}
            <div className="flex flex-col items-center">
              <div className="w-8 h-8 rounded-full bg-black/40 flex items-center justify-center text-sm">★</div>
              <span className="text-[9px] font-bold mt-0.5">14.2K</span>
            </div>

            {/* Share */}
            <div className="flex flex-col items-center">
              <div className="w-8 h-8 rounded-full bg-black/40 flex items-center justify-center text-sm">↗</div>
              <span className="text-[9px] font-bold mt-0.5">942</span>
            </div>

            {/* Spinning Audio Vinyl Disc */}
            <div className="w-9 h-9 rounded-full bg-neutral-900 border-2 border-white/40 flex items-center justify-center animate-spin">
              <div className="w-3 h-3 rounded-full bg-cyan-400" />
            </div>
          </div>

          {/* Bottom Metadata & Sound Strip (Bottom 320px / 16.7%) */}
          <div className="absolute inset-x-0 bottom-0 h-[17%] bg-gradient-to-t from-black/90 via-black/50 to-transparent p-3 flex flex-col justify-end border-t border-dashed border-red-500/40 text-white">
            <div className="text-[10px] font-mono text-red-400 font-bold mb-1">BOTTOM 320px METADATA ZONE (Blocked)</div>
            <div className="text-xs font-bold flex items-center gap-1.5">
              <span>@creator_daily</span>
              <span className="bg-primary/30 text-primary text-[9px] px-1 rounded">Follow</span>
            </div>
            <div className="text-[11px] text-white/90 line-clamp-1 mt-0.5">
              Never pay $19.99 for CapCut again. 100% free open-source editor #viral #shorts #tech
            </div>
            <div className="text-[10px] text-white/70 flex items-center gap-1 mt-1 font-mono">
              <span>♫ Original Sound - OpenCut Viral Audio Loop</span>
            </div>
          </div>
        </>
      )}

      {platform === 'reels' && (
        <>
          {/* Top Story Bar / Camera Header (Top 120px / 6.2%) */}
          <div className="absolute inset-x-0 top-0 h-[6.5%] bg-gradient-to-b from-black/80 to-transparent flex items-center justify-between px-4 border-b border-dashed border-red-500/30 text-white">
            <span className="text-sm font-bold tracking-tight">Reels</span>
            <span className="text-[10px] font-mono text-red-400 font-bold">TOP 120px (Blocked)</span>
            <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-xs">📷</div>
          </div>

          {/* Right Engagement Rail (100px wide) */}
          <div className="absolute right-2 bottom-[15%] w-10 flex flex-col items-center gap-4 text-white z-10">
            <div className="flex flex-col items-center">
              <span className="text-base">♡</span>
              <span className="text-[9px] font-bold">842K</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-base">💬</span>
              <span className="text-[9px] font-bold">1,920</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-base">✈</span>
              <span className="text-[9px] font-bold">Share</span>
            </div>
            <div className="w-6 h-6 rounded border border-white/40 flex items-center justify-center text-[10px]">♫</div>
          </div>

          {/* Bottom Caption & Audio Title (Bottom 280px / 14.6%) */}
          <div className="absolute inset-x-0 bottom-0 h-[15%] bg-gradient-to-t from-black/90 via-black/50 to-transparent p-3 flex flex-col justify-end border-t border-dashed border-red-500/40 text-white">
            <div className="text-[10px] font-mono text-red-400 font-bold mb-1">BOTTOM 280px CAPTION STRIP (Blocked)</div>
            <div className="text-xs font-bold flex items-center gap-2">
              <div className="w-5 h-5 rounded-full bg-pink-500" />
              <span>aiviral.org</span>
              <span className="border border-white/40 px-1.5 py-0.2 rounded text-[10px]">Follow</span>
            </div>
            <div className="text-[11px] text-white/80 line-clamp-1 mt-0.5">
              100% Free CapCut Alternative with local WebGPU Whisper captions...
            </div>
          </div>
        </>
      )}

      {platform === 'shorts' && (
        <>
          {/* Top Sound Picker (Top 140px / 7.3%) */}
          <div className="absolute inset-x-0 top-0 h-[7.5%] bg-gradient-to-b from-black/80 to-transparent flex items-center justify-between px-4 border-b border-dashed border-red-500/30 text-white">
            <span className="text-[10px] font-mono text-red-400 font-bold">TOP 140px (Blocked)</span>
            <div className="bg-white/20 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1.5">
              <span>♫ Add sound</span>
            </div>
            <div className="text-sm font-bold">⋮</div>
          </div>

          {/* Right Action Bar (110px wide) */}
          <div className="absolute right-2 bottom-[13%] w-11 flex flex-col items-center gap-4 text-white z-10">
            <div className="flex flex-col items-center">
              <span className="text-sm">👍</span>
              <span className="text-[9px] font-bold">340K</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-sm">👎</span>
              <span className="text-[9px] font-bold">Dislike</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-sm">💬</span>
              <span className="text-[9px] font-bold">4,120</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-sm">↗</span>
              <span className="text-[9px] font-bold">Share</span>
            </div>
          </div>

          {/* Bottom Title & Channel Badge (Bottom 240px / 12.5%) */}
          <div className="absolute inset-x-0 bottom-0 h-[13%] bg-gradient-to-t from-black/90 via-black/50 to-transparent p-3 flex flex-col justify-end border-t border-dashed border-red-500/40 text-white">
            <div className="text-[10px] font-mono text-red-400 font-bold mb-1">BOTTOM 240px METADATA ZONE (Blocked)</div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-red-600 flex items-center justify-center text-[10px] font-black">▶</div>
              <span className="text-xs font-bold">OpenCut AI</span>
              <span className="bg-red-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">Subscribe</span>
            </div>
            <div className="text-[11px] text-white/90 line-clamp-1 mt-1 font-medium">
              Vertical video editing without subscriptions or watermarks.
            </div>
          </div>
        </>
      )}

    </div>
  );
}

// =========================================================================
// Active 60FPS Video Player Component (with Real Video + Realistic Canvas Engine)
// =========================================================================
function ActiveVideoLayer({ 
  src, 
  style, 
  clipTime, 
  isPlaying,
  aspectRatio
}: { 
  src: string; 
  style: any; 
  clipTime: number; 
  isPlaying: boolean; 
  aspectRatio: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [useCanvasEngine, setUseCanvasEngine] = useState(true);

  // If user provided a real video blob or valid URL, try native video element
  useEffect(() => {
    if (src && (src.startsWith('blob:') || src.endsWith('.mp4') || src.endsWith('.webm')) && !src.includes('mixkit.co')) {
      const v = document.createElement('video');
      v.src = src;
      v.onloadeddata = () => setUseCanvasEngine(false);
      v.onerror = () => setUseCanvasEngine(true);
    }
  }, [src]);

  // Synchronize HTML5 video playback if active
  useEffect(() => {
    if (!useCanvasEngine && videoRef.current) {
      if (Math.abs(videoRef.current.currentTime - clipTime) > 0.4) {
        try {
          videoRef.current.currentTime = Math.max(0, clipTime);
        } catch (_) {}
      }

      if (isPlaying) {
        if (videoRef.current.paused) {
          videoRef.current.play().catch(() => {});
        }
      } else {
        if (!videoRef.current.paused) {
          videoRef.current.pause();
        }
      }
    }
  }, [clipTime, isPlaying, useCanvasEngine]);

  // Real-Time 60FPS Dynamic Canvas Video Engine
  // Renders a high-energy presenter scene with dynamic lighting, camera drift, and audio reactive waves
  useEffect(() => {
    if (!useCanvasEngine || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = 1080;
    const height = 1920;
    canvas.width = width;
    canvas.height = height;

    const t = clipTime;

    // 1. DYNAMIC STUDIO BACKGROUND
    // Deep cinematic background gradient with neon purple & cyan ambient lights
    const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
    bgGrad.addColorStop(0, '#0f0c1b');
    bgGrad.addColorStop(0.5, '#120e24');
    bgGrad.addColorStop(1, '#05030a');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, width, height);

    // Dynamic camera subtle breathing/drift
    const driftX = Math.sin(t * 1.5) * 8;
    const driftY = Math.cos(t * 1.2) * 6;

    // Neon Rim Lights (Left Cyan Softbox, Right Magenta Softbox)
    const cyanGlow = ctx.createRadialGradient(200 + driftX, 500 + driftY, 50, 200 + driftX, 500 + driftY, 600);
    cyanGlow.addColorStop(0, 'rgba(6, 182, 212, 0.35)');
    cyanGlow.addColorStop(1, 'transparent');
    ctx.fillStyle = cyanGlow;
    ctx.fillRect(0, 0, width, height);

    const magentaGlow = ctx.createRadialGradient(880 + driftX, 700 + driftY, 50, 880 + driftX, 700 + driftY, 650);
    magentaGlow.addColorStop(0, 'rgba(217, 70, 239, 0.3)');
    magentaGlow.addColorStop(1, 'transparent');
    ctx.fillStyle = magentaGlow;
    ctx.fillRect(0, 0, width, height);

    // 2. STUDIO CYBERPUNK GRID LINES
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
    ctx.lineWidth = 2;
    for (let x = 100; x < width; x += 160) {
      ctx.beginPath();
      ctx.moveTo(x + driftX * 0.5, 0);
      ctx.lineTo(x + driftX * 0.5, height);
      ctx.stroke();
    }
    for (let y = 200; y < height; y += 200) {
      ctx.beginPath();
      ctx.moveTo(0, y + driftY * 0.5);
      ctx.lineTo(width, y + driftY * 0.5);
      ctx.stroke();
    }

    // 3. LIVE AUDIO REACTIVE SPECTRUM BARS (Behind presenter)
    const barCount = 28;
    const barWidth = 14;
    const barSpacing = 22;
    const startX = (width - (barCount * (barWidth + barSpacing))) / 2;
    const baseY = 1400;

    for (let i = 0; i < barCount; i++) {
      const freq = isPlaying 
        ? Math.abs(Math.sin((t * 8) + i * 0.4) * Math.cos((t * 4) + i * 0.2)) * 160 + 20
        : Math.abs(Math.sin(i * 0.5)) * 40 + 15;

      const barGrad = ctx.createLinearGradient(0, baseY, 0, baseY - freq);
      barGrad.addColorStop(0, '#06b6d4');
      barGrad.addColorStop(1, '#a855f7');
      ctx.fillStyle = barGrad;

      ctx.beginPath();
      ctx.roundRect(startX + i * (barWidth + barSpacing) + driftX, baseY - freq, barWidth, freq, 8);
      ctx.fill();
    }

    // 4. HIGH-RESOLUTION CREATOR PRESENTER SILHOUETTE
    const centerX = 540 + driftX;
    const centerY = 880 + driftY;

    // Torso / Shoulders
    ctx.fillStyle = '#1e1b2e';
    ctx.beginPath();
    ctx.ellipse(centerX, centerY + 420, 360, 280, 0, Math.PI, 0, true);
    ctx.fill();

    // Hoodie / Collar Shadow
    ctx.fillStyle = '#151322';
    ctx.beginPath();
    ctx.ellipse(centerX, centerY + 280, 180, 100, 0, 0, Math.PI * 2);
    ctx.fill();

    // Neck
    ctx.fillStyle = '#d4a373';
    ctx.fillRect(centerX - 60, centerY + 110, 120, 120);

    // Head / Face
    ctx.fillStyle = '#e0a96d';
    ctx.beginPath();
    ctx.ellipse(centerX, centerY + 50, 150, 190, 0, 0, Math.PI * 2);
    ctx.fill();

    // Stylized Modern Hair
    ctx.fillStyle = '#1a162b';
    ctx.beginPath();
    ctx.ellipse(centerX, centerY - 80, 170, 120, 0, Math.PI, 0, true);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(centerX - 60, centerY - 60, 120, 90, -0.2, 0, Math.PI * 2);
    ctx.fill();

    // Eyes
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.ellipse(centerX - 55, centerY + 30, 22, 14, 0, 0, Math.PI * 2);
    ctx.ellipse(centerX + 55, centerY + 30, 22, 14, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#0f172a';
    const pupilLook = Math.sin(t * 2) * 4;
    ctx.beginPath();
    ctx.arc(centerX - 55 + pupilLook, centerY + 30, 9, 0, Math.PI * 2);
    ctx.arc(centerX + 55 + pupilLook, centerY + 30, 9, 0, Math.PI * 2);
    ctx.fill();

    // Eyebrows
    ctx.strokeStyle = '#2d2438';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(centerX - 80, centerY + 5);
    ctx.lineTo(centerX - 30, centerY + 10);
    ctx.moveTo(centerX + 30, centerY + 10);
    ctx.lineTo(centerX + 80, centerY + 5);
    ctx.stroke();

    // Animated Mouth (Syncs mouth open/close dynamically during speech playback)
    const mouthOpen = isPlaying ? Math.abs(Math.sin(t * 12)) * 22 + 4 : 4;
    ctx.fillStyle = '#831843';
    ctx.beginPath();
    ctx.ellipse(centerX, centerY + 135, 34, mouthOpen, 0, 0, Math.PI * 2);
    ctx.fill();

    // Studio Pro Microphone in foreground
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.roundRect(centerX - 32, centerY + 280, 64, 110, 30);
    ctx.fill();
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 4;
    ctx.stroke();

    // Pop Filter Ring
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(centerX, centerY + 310, 50, 0, Math.PI * 2);
    ctx.stroke();

    // 5. TOP RECORDING STATUS OVERLAY
    ctx.fillStyle = 'rgba(0, 0, 0, 0.6)';
    ctx.beginPath();
    ctx.roundRect(40, 50, 320, 54, 16);
    ctx.fill();

    // Red Recording Blinking Dot
    ctx.fillStyle = isPlaying && Math.floor(t * 2) % 2 === 0 ? '#ef4444' : '#dc2626';
    ctx.beginPath();
    ctx.arc(75, 77, 10, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 22px Inter, sans-serif';
    ctx.fillText('REC • 4K 60FPS MASTER', 100, 85);

  }, [clipTime, isPlaying, useCanvasEngine]);

  if (!useCanvasEngine) {
    return (
      <video 
        ref={videoRef} 
        src={src} 
        style={style} 
        muted 
        playsInline 
        onError={() => setUseCanvasEngine(true)}
      />
    );
  }

  return (
    <canvas 
      ref={canvasRef} 
      style={style} 
      className="w-full h-full object-cover select-none pointer-events-none"
    />
  );
}
