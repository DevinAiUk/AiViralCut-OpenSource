import { Check, X, ShieldAlert, Star } from 'lucide-react';

export function ComparisonTable() {
  const features = [
    { 
      name: 'Subscription Price', 
      aiviral: 'zsh Forever (Open Source)', 
      capcut: '.99 / month (Hiked from .99)', 
      shotcut: 'Free', 
      kdenlive: 'Free' 
    },
    { 
      name: 'Trustpilot Rating', 
      aiviral: 'Community Backed', 
      capcut: '1.2 / 5.0 (Severe Backlash)', 
      shotcut: '3.4 / 5.0', 
      kdenlive: '3.6 / 5.0' 
    },
    { 
      name: 'AI Auto-Captions', 
      aiviral: 'Free (Offline Whisper Model)', 
      capcut: 'Paywalled behind .99 Pro', 
      shotcut: 'No AI Captions', 
      kdenlive: 'Complex Python Setup' 
    },
    { 
      name: 'Word-by-Word Kinetic Styling', 
      aiviral: 'Yes (Hormozi, MrBeast, Neon)', 
      capcut: 'Pro Only', 
      shotcut: 'None', 
      kdenlive: 'None' 
    },
    { 
      name: 'One-Click Voice Isolation', 
      aiviral: 'Free Local DSP Denoiser', 
      capcut: 'Paywalled behind Pro', 
      shotcut: 'Basic Noise Gate', 
      kdenlive: 'Standard High-Pass' 
    },
    { 
      name: 'Automated Silence & Jump-Cut Removal', 
      aiviral: 'Yes (Edit by Text)', 
      capcut: 'Pro Gated', 
      shotcut: 'Manual Cutting Only', 
      kdenlive: 'Manual Cutting Only' 
    },
    { 
      name: 'Integrated Royalty-Free Asset Broker', 
      aiviral: 'Free (Pexels, Pixabay, Freesound)', 
      capcut: 'Most Media Gated by Pro', 
      shotcut: 'No Built-in Assets', 
      kdenlive: 'No Built-in Assets' 
    },
    { 
      name: 'Watermark-Free 4K 60FPS Export', 
      aiviral: 'Yes (Unrestricted FFmpeg)', 
      capcut: 'Resolution Gated / Taxes', 
      shotcut: 'Yes', 
      kdenlive: 'Yes' 
    },
    { 
      name: 'US PAFACA / Data Ban Risk', 
      aiviral: 'Zero (100% Offline / Local)', 
      capcut: 'High (Cloud & Regulatory Risk)', 
      shotcut: 'Zero', 
      kdenlive: 'Zero' 
    },
    { 
      name: 'Vertical Short-Form Workflow', 
      aiviral: 'Native 9:16 + TikTok Safe Zones', 
      capcut: 'Yes', 
      shotcut: 'Clunky Landscape UI', 
      kdenlive: 'Clunky Desktop UI' 
    }
  ];

  return (
    <section className="py-24 bg-muted/20 border-t border-border/50">
      <div className="container mx-auto px-4 max-w-6xl">
        
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-bold mb-4 font-mono">
            <ShieldAlert className="w-3.5 h-3.5" />
            CapCut Pro Price Doubled to .99/mo
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold mb-4 text-foreground tracking-tight">
            Why Creators Are Fleeing CapCut
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-3xl mx-auto">
            CapCut holds a <strong>1.2/5 rating on Trustpilot</strong> after paywalling auto-captions, noise removal, and export resolutions. Shotcut and Kdenlive are too clunky for vertical video. OpenCut AI bridges the gap.
          </p>
        </div>

        {/* Comparison Table */}
        <div className="overflow-x-auto">
          <div className="inline-block min-w-full align-middle">
            <div className="border border-border/70 rounded-2xl overflow-hidden bg-card shadow-2xl">
              <table className="min-w-full divide-y divide-border/60">
                <thead className="bg-muted/40">
                  <tr>
                    <th scope="col" className="py-4 pl-6 pr-3 text-left text-xs font-bold text-muted-foreground uppercase tracking-wider w-1/3">
                      Feature / Capability
                    </th>
                    <th scope="col" className="px-3 py-4 text-center text-sm font-extrabold text-primary bg-primary/10 w-1/4">
                      OpenCut AI (aiviral.org)
                    </th>
                    <th scope="col" className="px-3 py-4 text-center text-xs font-bold text-red-400 w-1/4">
                      CapCut Pro (.99/mo)
                    </th>
                    <th scope="col" className="px-3 py-4 text-center text-xs font-semibold text-muted-foreground w-1/6">
                      Legacy NLEs (Shotcut/Kdenlive)
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/40 bg-card text-xs">
                  {features.map((feature, idx) => (
                    <tr key={feature.name} className={idx % 2 === 0 ? 'bg-muted/10' : ''}>
                      <td className="py-4 pl-6 pr-3 font-semibold text-foreground">
                        {feature.name}
                      </td>
                      <td className="px-3 py-4 text-center font-bold text-primary bg-primary/5">
                        <div className="flex items-center justify-center gap-1.5">
                          <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                          <span>{feature.aiviral}</span>
                        </div>
                      </td>
                      <td className="px-3 py-4 text-center text-red-300 font-medium">
                        <div className="flex items-center justify-center gap-1.5">
                          <X className="w-4 h-4 text-red-500 flex-shrink-0" />
                          <span>{feature.capcut}</span>
                        </div>
                      </td>
                      <td className="px-3 py-4 text-center text-muted-foreground">
                        <span>{feature.shotcut}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
