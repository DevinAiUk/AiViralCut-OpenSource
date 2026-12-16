import * as React from 'react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showWordmark?: boolean;
  withGlow?: boolean;
  className?: string;
}

export function Logo({
  size = 'md',
  showWordmark = true,
  withGlow = true,
  className = ''
}: LogoProps) {
  const sizeMap = {
    sm: { img: 'w-6 h-6', text: 'text-sm', sub: 'text-[8px]' },
    md: { img: 'w-8 h-8', text: 'text-base', sub: 'text-[9px]' },
    lg: { img: 'w-10 h-10', text: 'text-xl', sub: 'text-[10px]' },
    xl: { img: 'w-16 h-16', text: 'text-3xl', sub: 'text-xs' },
  };

  const currentSize = sizeMap[size];

  return (
    <div className={`flex items-center gap-2.5 select-none ${className}`}>
      {/* Brand Icon Mark */}
      <div className="relative flex items-center justify-center shrink-0">
        {withGlow && (
          <div className="absolute inset-0 rounded-full bg-cyan-500/25 blur-md pointer-events-none scale-110" />
        )}
        <img
          src="/logo.png"
          alt="AiViral Logo"
          className={`${currentSize.img} object-contain relative z-10 drop-shadow-[0_0_12px_rgba(6,182,212,0.45)] hover:scale-105 transition-transform duration-200`}
        />
      </div>

      {/* Wordmark */}
      {showWordmark && (
        <div className="flex flex-col leading-tight">
          <span className={`font-black tracking-tight ${currentSize.text} flex items-center gap-1.5`}>
            <span className="bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500 bg-clip-text text-transparent font-extrabold">
              AiViral
            </span>
            <span className="text-[9px] bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 text-cyan-400 font-mono px-1.5 py-0.2 rounded-full font-bold uppercase tracking-wider">
              Pro
            </span>
          </span>
          <span className={`text-muted-foreground/80 font-mono ${currentSize.sub} tracking-wide`}>
            aiviral.org
          </span>
        </div>
      )}
    </div>
  );
}
