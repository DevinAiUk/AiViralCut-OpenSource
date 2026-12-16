import { Link } from "@tanstack/react-router";
import { Scissors } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-background py-12 md:py-16 border-t border-border/40">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2">
            <Link to="/" className="flex items-center gap-2.5 mb-4 group">
              <div className="relative flex items-center justify-center w-8 h-8">
                <div className="absolute inset-0 rounded-full bg-cyan-500/20 blur-sm" />
                <img
                  src="/logo.png"
                  alt="AiViral Logo"
                  className="w-7 h-7 object-contain relative z-10 drop-shadow-[0_0_8px_rgba(6,182,212,0.45)]"
                />
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-black text-lg tracking-tight bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500 bg-clip-text text-transparent">
                  AiViral
                </span>
                <span className="text-[9px] font-mono text-muted-foreground mt-0.5">aiviral.org</span>
              </div>
            </Link>
            <p className="text-sm text-muted-foreground max-w-sm">
              The local-first, open-source video editor designed for modern creators. 
              Built on OpenCut. No paywalls, no cloud subscriptions, no watermarks.
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-4 text-sm">Product</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><Link to="/compare-capcut" className="hover:text-foreground">vs CapCut</Link></li>
              <li><Link to="/free-editor-no-watermark" className="hover:text-foreground">Free Editor No Watermark</Link></li>
              <li><Link to="/pricing" className="hover:text-foreground">Pricing</Link></li>
              <li><Link to="/editor" className="hover:text-foreground">Web Editor</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4 text-sm">Legal & Community</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><a href="https://github.com/opencut/opencut" target="_blank" rel="noreferrer" className="hover:text-foreground">GitHub</a></li>
              <li><a href="#" className="hover:text-foreground">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-foreground">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-border/40 text-center text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} AIViral. All rights reserved. Not affiliated with Bytedance or CapCut.
        </div>
      </div>
    </footer>
  );
}
