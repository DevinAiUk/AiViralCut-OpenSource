import { Image as ImageIcon, Music, Video, Sparkles, SmilePlus, Layers } from "lucide-react";

export function AssetEngineShowcase() {
  const assets = [
    {
      title: "Stock Video",
      description: "Pexels & Pixabay APIs built-in. AI text-to-video (Runway/Luma) available.",
      icon: <Video className="w-8 h-8 text-blue-500" />
    },
    {
      title: "Stock Images",
      description: "5.8M+ assets from Pixabay & Unsplash. AI Text-to-image with SDXL.",
      icon: <ImageIcon className="w-8 h-8 text-indigo-500" />
    },
    {
      title: "Music Tracks",
      description: "Pixabay Music & YouTube Audio Library. ElevenLabs text-to-music.",
      icon: <Music className="w-8 h-8 text-purple-500" />
    },
    {
      title: "Sound Effects",
      description: "Freesound API. ElevenLabs AI SFX generator.",
      icon: <Sparkles className="w-8 h-8 text-pink-500" />
    },
    {
      title: "Emoji & Stickers",
      description: "Noto Emoji & OpenMoji. AI sticker generation with auto bg-removal.",
      icon: <SmilePlus className="w-8 h-8 text-yellow-500" />
    },
    {
      title: "Transitions & FX",
      description: "Curated open-source FFmpeg filter/LUT pack included by default.",
      icon: <Layers className="w-8 h-8 text-orange-500" />
    }
  ];

  return (
    <section className="py-24 bg-background overflow-hidden relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl -z-10"></div>
      
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-sm font-medium text-primary mb-6">
              The Differentiator
            </div>
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Integrated Royalty-Free Asset Engine</h2>
            <p className="text-lg text-muted-foreground mb-8">
              CapCut gates these behind Pro. AIViral gives you a unified in-app "Asset Panel" sourced from a blended stack of free APIs, plus on-demand AI generation. 
              No context switching. No surprise licensing issues.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-start">
                <div className="flex-shrink-0 mt-1">
                  <div className="flex items-center justify-center h-8 w-8 rounded-full bg-green-500/20 text-green-500">
                    <CheckIcon />
                  </div>
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-medium text-foreground">Commercial-Safe Filters</h3>
                  <p className="mt-1 text-muted-foreground">Only surface assets tagged for commercial use by default.</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="flex-shrink-0 mt-1">
                  <div className="flex items-center justify-center h-8 w-8 rounded-full bg-green-500/20 text-green-500">
                    <CheckIcon />
                  </div>
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-medium text-foreground">Licensing Manifests</h3>
                  <p className="mt-1 text-muted-foreground">Store license metadata with every imported asset so exports include a full licensing manifest on request.</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="flex-shrink-0 mt-1">
                  <div className="flex items-center justify-center h-8 w-8 rounded-full bg-green-500/20 text-green-500">
                    <CheckIcon />
                  </div>
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-medium text-foreground">Local Caching</h3>
                  <p className="mt-1 text-muted-foreground">Assets are cached locally in IndexedDB/SQLite for offline reuse and lightning-fast loading.</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            {assets.map((asset, i) => (
              <div key={i} className="p-6 rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm shadow-sm hover:shadow-md transition-shadow hover:border-primary/30">
                <div className="mb-4">{asset.icon}</div>
                <h4 className="text-lg font-semibold mb-2">{asset.title}</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">{asset.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function CheckIcon() {
  return (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
    </svg>
  );
}
