import { useState } from 'react';
import { createFileRoute } from '@tanstack/react-router';
import { ResourceLibrary } from '../components/editor/ResourceLibrary';
import { VideoPreview } from '../components/editor/VideoPreview';
import { PropertiesPanel } from '../components/editor/PropertiesPanel';
import { Timeline } from '../components/editor/Timeline';
import { AiToolsModal } from '../components/editor/AiToolsModal';
import { ExportModal } from '../components/editor/ExportModal';
import { RetentionGraderModal } from '../components/editor/RetentionGraderModal';
import { evaluateOpeningRetention } from '../lib/analytics/retentionGrader';
import { 
  Scissors, 
  Settings, 
  LogOut, 
  Download, 
  Sparkles, 
  ShieldCheck, 
  Smartphone,
  ChevronDown,
  Flame
} from 'lucide-react';
import { Link } from '@tanstack/react-router';
import { EditorProvider, useEditor } from '../components/editor/EditorContext';

export const Route = createFileRoute('/editor')({ component: EditorPage });

function EditorPage() {
  return (
    <EditorProvider>
      <EditorWorkspace />
    </EditorProvider>
  );
}

function EditorWorkspace() {
  const { 
    clips,
    media,
    setExportModalOpen, 
    setAiModalOpen, 
    setAiModalTab,
    aspectRatio,
    setAspectRatio 
  } = useEditor();

  const [retentionModalOpen, setRetentionModalOpen] = useState(false);
  const evaluation = evaluateOpeningRetention(clips, media);

  return (
    <div className="h-screen w-full flex flex-col bg-background text-foreground overflow-hidden font-sans select-none">
      
      {/* Top Menu Bar */}
      <header className="h-12 border-b border-border/60 bg-background/95 flex items-center justify-between px-4 z-30">
        
        {/* Left: Branding & Aspect Ratio */}
        <div className="flex items-center gap-4">
          <Link to="/" className="flex items-center gap-2.5 group hover:opacity-95 transition-opacity">
            <div className="relative flex items-center justify-center w-8 h-8">
              <div className="absolute inset-0 rounded-full bg-cyan-500/25 blur-sm group-hover:bg-cyan-500/40 transition-all" />
              <img
                src="/logo.png"
                alt="AiViral Logo"
                className="w-7 h-7 object-contain relative z-10 drop-shadow-[0_0_10px_rgba(6,182,212,0.6)] group-hover:scale-105 transition-transform"
              />
            </div>
            <div className="flex flex-col leading-none">
              <div className="flex items-center gap-1.5">
                <span className="font-black text-sm tracking-tight bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500 bg-clip-text text-transparent">
                  AiViral
                </span>
                <span className="text-[9px] bg-cyan-500/15 border border-cyan-500/35 text-cyan-400 font-mono px-1.5 py-0.5 rounded-full font-bold uppercase tracking-wider">
                  PRO
                </span>
              </div>
              <span className="text-[9px] text-muted-foreground font-mono mt-0.5">aiviral.org</span>
            </div>
          </Link>

          <div className="h-4 w-px bg-border/60" />

          {/* Canvas Aspect Selector */}
          <div className="flex items-center gap-1 bg-muted/40 px-2 py-1 rounded-lg border border-border/50 text-xs font-medium">
            <Smartphone className="w-3.5 h-3.5 text-primary" />
            <select
              value={aspectRatio}
              onChange={(e) => setAspectRatio(e.target.value as any)}
              className="bg-transparent text-foreground text-xs font-bold focus:outline-none cursor-pointer"
            >
              <option value="9:16">9:16 (TikTok / Reels / Shorts)</option>
              <option value="1:1">1:1 (Square Feed)</option>
              <option value="16:9">16:9 (YouTube Widescreen)</option>
              <option value="4:5">4:5 (Portrait)</option>
            </select>
          </div>
        </div>

        {/* Center: AI Shortcuts & Viral Retention Grader */}
        <div className="hidden md:flex items-center gap-2">
          <button
            onClick={() => setRetentionModalOpen(true)}
            className={'flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-bold transition-all shadow-sm ' + (
              evaluation.totalScore >= 90
                ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-400 hover:bg-emerald-500/25'
                : 'bg-orange-500/15 border-orange-500/40 text-orange-400 hover:bg-orange-500/25 animate-pulse'
            )}
            title="3-Second Algorithmic Hook Retention Grader"
          >
            <Flame className="w-3.5 h-3.5 fill-current" />
            <span>Hook Score: {evaluation.totalScore}/100 ({evaluation.grade})</span>
          </button>
          <button
            onClick={() => {
              setAiModalTab('captions');
              setAiModalOpen(true);
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary/10 border border-primary/30 text-primary hover:bg-primary/20 text-xs font-bold transition-all shadow-sm"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Local Whisper Captions</span>
          </button>

          <button
            onClick={() => {
              setAiModalTab('silence');
              setAiModalOpen(true);
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-orange-500/10 border border-orange-500/30 text-orange-400 hover:bg-orange-500/20 text-xs font-bold transition-all"
          >
            <span>Auto Silence Cut</span>
          </button>
        </div>

        {/* Right: Export & Settings */}
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setExportModalOpen(true)}
            className="h-8 px-4 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 transition-all shadow-md shadow-emerald-600/20 hover:scale-105"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export (Watermark-Free)</span>
          </button>

          <Link to="/" className="text-muted-foreground hover:text-red-400 transition-colors p-1.5" title="Exit to Home">
            <LogOut className="w-4 h-4" />
          </Link>
        </div>

      </header>

      {/* Main Workspace */}
      <main className="flex-1 flex flex-col min-h-0">
        
        {/* Top Half: Resource Library, Video Preview Stage, Properties Panel */}
        <div className="flex-[6] flex min-h-0">
          
          {/* Left: Asset Broker & Resource Library */}
          <div className="w-[360px] flex-shrink-0 min-w-0">
            <ResourceLibrary />
          </div>
          
          {/* Center: Video Preview Stage */}
          <div className="flex-1 min-w-0 border-l border-r border-border/50 shadow-2xl z-10">
            <VideoPreview />
          </div>
          
          {/* Right: Properties Panel */}
          <div className="w-[300px] flex-shrink-0 min-w-0">
            <PropertiesPanel />
          </div>
        </div>

        {/* Bottom Half: 5-Track Timeline */}
        <div className="flex-[4] min-h-0 border-t border-border shadow-[0_-10px_40px_rgba(0,0,0,0.5)] z-20">
          <Timeline />
        </div>

      </main>

      {/* AI Studio Modal */}
      <AiToolsModal />

      {/* Watermark-Free Export Modal */}
      <ExportModal />

      {/* 3-Second Viral Hook Retention Grader Modal */}
      <RetentionGraderModal 
        open={retentionModalOpen} 
        onClose={() => setRetentionModalOpen(false)} 
      />

    </div>
  );
}
