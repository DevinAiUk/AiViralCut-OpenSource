import * as React from "react";
import { Link } from "@tanstack/react-router";
import { Button } from "../ui/button";
import { Scissors, Sparkles, Mail } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import { Input } from "../ui/input";

export function Navbar() {
  const [isBetaSubmitted, setIsBetaSubmitted] = React.useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 flex h-16 items-center justify-between max-w-6xl">
        <div className="flex gap-6 md:gap-10">
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="relative flex items-center justify-center w-9 h-9">
              <div className="absolute inset-0 rounded-full bg-cyan-500/20 blur-md group-hover:bg-cyan-500/35 transition-all" />
              <img
                src="/logo.png"
                alt="AiViral Logo"
                className="w-8 h-8 object-contain relative z-10 drop-shadow-[0_0_12px_rgba(6,182,212,0.55)] group-hover:scale-105 transition-transform"
              />
            </div>
            <div className="flex flex-col leading-none">
              <span className="inline-block font-black text-xl tracking-tight bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500 bg-clip-text text-transparent">
                AiViral
              </span>
              <span className="text-[9px] font-mono text-muted-foreground/80 mt-0.5">aiviral.org</span>
            </div>
          </Link>
          <nav className="hidden md:flex gap-6">
            <Link
              to="/changelog"
              className="flex items-center text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Changelog
            </Link>
            <Link
              to="/compare-capcut"
              className="flex items-center text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              vs CapCut
            </Link>
            <Link
              to="/pricing"
              className="flex items-center text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Pricing
            </Link>
            <a
              href="https://github.com/opencut/opencut"
              target="_blank"
              rel="noreferrer"
              className="flex items-center text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              GitHub
            </a>
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <Link to="/editor">
            <Button variant="ghost" className="hidden sm:inline-flex">
              Open Web Editor
            </Button>
          </Link>
          
          <Dialog>
            <DialogTrigger render={<Button variant="secondary" className="hidden sm:inline-flex bg-gradient-to-r from-indigo-500 to-purple-500 text-white hover:from-indigo-600 hover:to-purple-600 border-0" />}>
              <Sparkles className="w-4 h-4 mr-2" /> Join Beta
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400">Join the AIViral Beta</DialogTitle>
                <DialogDescription className="text-base pt-2">
                  Get early access to our local-first AI features, watermark-free 4K exports, and royalty-free asset engine.
                </DialogDescription>
              </DialogHeader>
              <div className="flex flex-col gap-4 py-4">
                {!isBetaSubmitted ? (
                  <form onSubmit={(e) => { e.preventDefault(); setIsBetaSubmitted(true); }} className="flex w-full items-center space-x-2">
                    <Input type="email" placeholder="Email address" required className="flex-1" />
                    <Button type="submit">Subscribe</Button>
                  </form>
                ) : (
                  <div className="flex flex-col items-center justify-center py-6 text-center animate-in zoom-in duration-300">
                    <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center mb-4">
                      <Mail className="w-6 h-6 text-green-500" />
                    </div>
                    <h3 className="text-xl font-semibold">You're on the list!</h3>
                    <p className="text-muted-foreground mt-2">We'll notify you when your beta access is ready.</p>
                  </div>
                )}
              </div>
            </DialogContent>
          </Dialog>

          <Button render={<a href="https://github.com/opencut/opencut/releases" target="_blank" rel="noreferrer" />}>
            Download
          </Button>
        </div>
      </div>
    </header>
  );
}
