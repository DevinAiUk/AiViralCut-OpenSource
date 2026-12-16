import { Button } from '../ui/button';
import { Link } from '@tanstack/react-router';
import { Download, PlayCircle, ShieldCheck, Sparkles, Zap, Flame, Scissors } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-background pt-24 pb-32">
      {/* Dynamic Background Glow */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-cyan-950/35 via-blue-950/20 to-background pointer-events-none" />
      
      <div className="container relative z-10 mx-auto px-4 text-center max-w-5xl">
        
        {/* CapCut Backlash Announcement Badge */}
        <Link 
          to="/compare-capcut" 
          className="inline-flex items-center rounded-full border border-red-500/30 bg-red-500/10 px-4 py-1.5 text-xs font-semibold text-red-300 mb-8 hover:bg-red-500/20 transition-all shadow-sm group"
        >
          <Flame className="h-3.5 w-3.5 text-red-400 mr-2 animate-bounce" />
          <span>CapCut hiked Pro to .99/mo with a 1.2/5 Trustpilot score. Switch to OpenCut AI.</span>
          <span className="ml-2 text-red-400 group-hover:translate-x-0.5 transition-transform">→</span>
        </Link>
        
        {/* Main Headline */}
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 text-foreground leading-[1.1]">
          The Unbannable, 100% Free <br className="hidden md:block" />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500">
            CapCut Alternative
          </span>
        </h1>
        
        {/* Subhead */}
        <p className="mt-4 max-w-3xl mx-auto text-lg md:text-xl text-muted-foreground mb-10 leading-relaxed font-normal">
          <strong>aiviral.org (OpenCut AI)</strong> is the desktop + web short-form video editor forked from OpenCut. 
          Get local Whisper kinetic auto-captions, one-click studio voice isolation, 
          watermark-free 4K exports, and a unified royalty-free asset engine. 
          Zero subscriptions. Zero ban risk.
        </p>
        
        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Button 
            render={<Link to="/editor" />} 
            size="lg" 
            className="h-14 px-8 text-base font-bold rounded-2xl bg-primary hover:bg-primary/90 shadow-xl shadow-primary/25 group transition-all hover:scale-105"
          >
            <PlayCircle className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
            Launch Web Editor (Free)
          </Button>

          <Button 
            render={<a href="https://github.com/DevinAiUk/AiViralCut/releases" target="_blank" rel="noreferrer" />} 
            size="lg" 
            variant="outline" 
            className="h-14 px-8 text-base font-bold rounded-2xl border-border/80 hover:bg-muted/50 group transition-all"
          >
            <Download className="mr-2 h-5 w-5 group-hover:-translate-y-0.5 transition-transform text-primary" />
            Download Desktop App (Tauri/WASM)
          </Button>
        </div>
        
        {/* Feature Badges */}
        <div className="mt-12 pt-8 border-t border-border/40 grid grid-cols-2 md:grid-cols-4 gap-4 text-xs text-muted-foreground">
          <div className="flex items-center justify-center gap-2 font-medium">
            <ShieldCheck className="h-4 w-4 text-emerald-400" />
            <span>Watermark-Free 4K 60FPS</span>
          </div>
          <div className="flex items-center justify-center gap-2 font-medium">
            <Sparkles className="h-4 w-4 text-primary" />
            <span>Local Whisper Captions</span>
          </div>
          <div className="flex items-center justify-center gap-2 font-medium">
            <Zap className="h-4 w-4 text-amber-400" />
            <span>Built-in Asset Broker</span>
          </div>
          <div className="flex items-center justify-center gap-2 font-medium">
            <ShieldCheck className="h-4 w-4 text-purple-400" />
            <span>100% Offline / No Ban Risk</span>
          </div>
        </div>

      </div>
      
      {/* Interactive Editor Preview Card */}
      <div className="relative mt-16 max-w-6xl mx-auto px-4">
        <Link 
          to="/editor" 
          className="block rounded-2xl border border-border/70 bg-card/80 backdrop-blur-md shadow-2xl overflow-hidden aspect-[16/9] relative group cursor-pointer transition-all hover:border-primary/50 hover:shadow-primary/20"
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />
          
          <div className="w-full h-full flex flex-col">
            {/* Window Bar */}
            <div className="h-10 border-b border-border/60 bg-muted/40 flex items-center justify-between px-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
                <span className="ml-3 text-xs text-muted-foreground font-mono font-medium">
                  aiviral.org — OpenCut AI Studio (9:16 Vertical Canvas)
                </span>
              </div>
              <div className="text-[11px] font-mono text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded">
                Ready to Edit
              </div>
            </div>

            {/* Visual Editor Teaser */}
            <div className="flex-1 bg-black/60 flex flex-col items-center justify-center p-8 relative overflow-hidden">
              <div className="w-20 h-20 rounded-2xl bg-primary/20 border border-primary/40 flex items-center justify-center text-primary group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300 shadow-xl shadow-primary/20">
                <PlayCircle className="w-10 h-10 ml-0.5" />
              </div>
              <h3 className="text-xl font-bold text-foreground mt-4 group-hover:text-primary transition-colors">
                Click to Open the Interactive Web Editor
              </h3>
              <p className="text-xs text-muted-foreground mt-1">
                Multi-track timeline, Pexels/Pixabay stock engine, and local Whisper auto-captions
              </p>
            </div>
          </div>
        </Link>
      </div>

    </section>
  );
}
