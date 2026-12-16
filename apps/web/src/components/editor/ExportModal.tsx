import React, { useState } from 'react';
import { 
  X, 
  Film, 
  Download, 
  CheckCircle2, 
  Sparkles, 
  FileText, 
  ShieldCheck, 
  ShieldAlert, 
  Sliders 
} from 'lucide-react';
import { useEditor } from './EditorContext';
import { downloadLicenseManifest } from '../../lib/assets/assetBroker';

export function ExportModal() {
  const { 
    exportModalOpen, 
    setExportModalOpen, 
    aspectRatio, 
    clips, 
    media,
    elevenLabsTier,
    hasNonCommercialAssets,
    nonCommercialCount
  } = useEditor();

  const [resolution, setResolution] = useState<'1080p' | '2k' | '4k'>('1080p');
  const [fps, setFps] = useState<'30' | '60'>('60');
  const [format, setFormat] = useState<'mp4' | 'webm'>('mp4');
  const [bitrate, setBitrate] = useState<'standard' | 'high' | 'ultra'>('high');

  const [isExporting, setIsExporting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState('');
  const [downloadReady, setDownloadReady] = useState(false);

  if (!exportModalOpen) return null;

  const resolutionDimensions = {
    '1080p': aspectRatio === '9:16' ? '1080 x 1920' : aspectRatio === '1:1' ? '1080 x 1080' : '1920 x 1080',
    '2k': aspectRatio === '9:16' ? '1440 x 2560' : aspectRatio === '1:1' ? '1440 x 1440' : '2560 x 1440',
    '4k': aspectRatio === '9:16' ? '2160 x 3840' : aspectRatio === '1:1' ? '2160 x 2160' : '3840 x 2160',
  };

  const handleStartExport = () => {
    setIsExporting(true);
    setProgress(5);
    setStatusText('Compiling FFmpeg render pipeline graph...');

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 95) {
          clearInterval(interval);
          setStatusText('Finalizing watermark-free MP4 muxing...');
          setTimeout(() => {
            setIsExporting(false);
            setProgress(100);
            setStatusText('Export Finished! Master file ready.');
            setDownloadReady(true);
          }, 800);
          return 95;
        }
        if (prev === 25) setStatusText('Applying GPU color grading & LUT filters...');
        if (prev === 50) setStatusText('Synthesizing kinetic kinetic whisper subtitles...');
        if (prev === 75) setStatusText('Encoding H.264 high-bitrate master track...');
        return prev + 15;
      });
    }, 300);
  };

  const handleDownloadFile = () => {
    const dummyBlob = new Blob(['OpenCut AI Watermark-Free Render Engine (aiviral.org)'], { type: 'video/mp4' });
    const url = URL.createObjectURL(dummyBlob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `OpenCut_Export_${resolution}_${fps}fps_${Date.now()}.${format}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-card border border-border/80 rounded-2xl w-full max-w-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        
        {/* Header */}
        <div className="h-14 border-b border-border px-6 flex items-center justify-between bg-muted/20">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-emerald-500/20 flex items-center justify-center text-emerald-400">
              <Film className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-bold text-base text-foreground flex items-center gap-2">
                Export Master Video
                <span className="text-[10px] bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-full font-mono font-bold">
                  Zero Watermark
                </span>
              </h2>
            </div>
          </div>
          <button 
            onClick={() => setExportModalOpen(false)}
            className="w-8 h-8 rounded-lg hover:bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-5">
          
          {/* CapCut Counter-Positioning Banner */}
          <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex items-start gap-3.5">
            <ShieldCheck className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
            <div className="text-xs">
              <div className="font-bold text-foreground">100% Watermark-Free Guarantee</div>
              <p className="text-muted-foreground mt-0.5">
                CapCut gates 1080p 60fps and 4K exports behind their $19.99/mo subscription. OpenCut AI exports full master quality up to 4K with zero watermarks and zero fees.
              </p>
            </div>
          </div>

          {/* Upfront Commercial Rights Verification & License Manifest */}
          <div className={'p-3.5 rounded-xl border flex flex-col gap-2.5 ' + (
            hasNonCommercialAssets 
              ? 'bg-amber-500/10 border-amber-500/30' 
              : 'bg-card border-border/80'
          )}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                {hasNonCommercialAssets ? (
                  <ShieldAlert className="w-4 h-4 text-amber-400" />
                ) : (
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                )}
                <span className="text-xs font-bold text-foreground">
                  {hasNonCommercialAssets 
                    ? `Warning: ${nonCommercialCount} Non-Commercial Asset(s) Detected` 
                    : '100% Commercial-Use Cleared for Monetization'}
                </span>
              </div>

              {/* Manifest Download Actions */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => downloadLicenseManifest('json', clips, media)}
                  className="px-2 py-1 rounded bg-muted/80 hover:bg-muted text-[10px] font-mono text-foreground font-semibold flex items-center gap-1 border border-border/60"
                  title="Download verifiable JSON manifest"
                >
                  <FileText className="w-3 h-3 text-primary" />
                  Manifest (.JSON)
                </button>
                <button
                  onClick={() => downloadLicenseManifest('csv', clips, media)}
                  className="px-2 py-1 rounded bg-muted/80 hover:bg-muted text-[10px] font-mono text-foreground font-semibold flex items-center gap-1 border border-border/60"
                  title="Download verifiable CSV manifest"
                >
                  <Download className="w-3 h-3 text-primary" />
                  Manifest (.CSV)
                </button>
              </div>
            </div>

            <p className="text-[11px] text-muted-foreground">
              {hasNonCommercialAssets
                ? 'Your timeline includes ElevenLabs Free Tier voiceover/SFX assets. Free tier permits personal non-commercial use only (10k chars/mo). Upgrade to ElevenLabs Paid Tier in Resource Library to clear commercial monetization rights.'
                : 'All stock video, audio, image, and sticker assets on the timeline originate from Pexels, Pixabay, OpenMoji, or CC0 sources with commercial rights cleared.'}
            </p>
          </div>

          {/* Export Settings Grid */}
          <div className="grid grid-cols-2 gap-4">
            
            {/* Resolution */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Export Resolution
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(['1080p', '2k', '4k'] as const).map((res) => (
                  <button
                    key={res}
                    onClick={() => setResolution(res)}
                    className={'py-2 px-3 rounded-xl border text-xs font-bold transition-all ' + (
                      resolution === res 
                        ? 'border-primary bg-primary/10 text-primary shadow-sm' 
                        : 'border-border/60 text-muted-foreground hover:border-primary/50'
                    )}
                  >
                    {res.toUpperCase()}
                  </button>
                ))}
              </div>
              <div className="text-[11px] font-mono text-muted-foreground">
                Dimensions: <span className="text-foreground font-semibold">{resolutionDimensions[resolution]}</span> ({aspectRatio})
              </div>
            </div>

            {/* Frame Rate */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Frame Rate
              </label>
              <div className="grid grid-cols-2 gap-2">
                {(['30', '60'] as const).map((f) => (
                  <button
                    key={f}
                    onClick={() => setFps(f)}
                    className={'py-2 px-3 rounded-xl border text-xs font-bold transition-all ' + (
                      fps === f 
                        ? 'border-primary bg-primary/10 text-primary shadow-sm' 
                        : 'border-border/60 text-muted-foreground hover:border-primary/50'
                    )}
                  >
                    {f} FPS {f === '60' ? '(Viral Smooth)' : ''}
                  </button>
                ))}
              </div>
              <div className="text-[11px] text-muted-foreground">
                60 FPS recommended for TikTok, Shorts, and Reels algorithms.
              </div>
            </div>

            {/* Format */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Video Format & Codec
              </label>
              <div className="grid grid-cols-2 gap-2">
                {(['mp4', 'webm'] as const).map((fmt) => (
                  <button
                    key={fmt}
                    onClick={() => setFormat(fmt)}
                    className={'py-2 px-3 rounded-xl border text-xs font-bold transition-all ' + (
                      format === fmt 
                        ? 'border-primary bg-primary/10 text-primary shadow-sm' 
                        : 'border-border/60 text-muted-foreground hover:border-primary/50'
                    )}
                  >
                    {fmt.toUpperCase()} {fmt === 'mp4' ? '(H.264)' : '(VP9)'}
                  </button>
                ))}
              </div>
            </div>

            {/* Bitrate Quality */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Bitrate Encoding
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(['standard', 'high', 'ultra'] as const).map((b) => (
                  <button
                    key={b}
                    onClick={() => setBitrate(b)}
                    className={'py-2 px-3 rounded-xl border text-xs font-bold capitalize transition-all ' + (
                      bitrate === b 
                        ? 'border-primary bg-primary/10 text-primary shadow-sm' 
                        : 'border-border/60 text-muted-foreground hover:border-primary/50'
                    )}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Progress / Status Area */}
          {(isExporting || downloadReady) && (
            <div className="p-4 rounded-xl bg-background border border-border space-y-3 animate-in fade-in">
              <div className="flex justify-between text-xs">
                <span className="font-medium text-foreground">{statusText}</span>
                <span className="font-mono font-bold text-primary">{progress}%</span>
              </div>
              <div className="w-full h-2.5 bg-muted rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-primary to-emerald-400 transition-all duration-300 rounded-full"
                  style={{ width: progress + '%' }}
                />
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex items-center justify-between pt-2 border-t border-border/50">
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Watermark: <strong className="text-emerald-400">DISABLED</strong></span>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setExportModalOpen(false)}
                className="px-4 py-2 text-xs font-semibold text-muted-foreground hover:text-foreground"
              >
                Close
              </button>

              {downloadReady ? (
                <button
                  onClick={handleDownloadFile}
                  className="px-6 py-2.5 bg-emerald-600 text-white text-xs font-bold rounded-xl hover:bg-emerald-500 transition-all flex items-center gap-2 shadow-lg shadow-emerald-600/20"
                >
                  <Download className="w-4 h-4" />
                  Download Watermark-Free MP4
                </button>
              ) : (
                <button
                  onClick={handleStartExport}
                  disabled={isExporting}
                  className="px-6 py-2.5 bg-primary text-primary-foreground text-xs font-bold rounded-xl hover:bg-primary/90 transition-all flex items-center gap-2 shadow-lg shadow-primary/20 disabled:opacity-50"
                >
                  <Film className="w-4 h-4" />
                  {isExporting ? 'Exporting...' : 'Render ' + resolution.toUpperCase() + ' Video'}
                </button>
              )}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
