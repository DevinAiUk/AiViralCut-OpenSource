import * as React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { ExternalLink } from "lucide-react";

interface TypographyProps {
  headerFont: string;
  bodyFont: string;
}

export function TypographyPreview({ headerFont, bodyFont }: TypographyProps) {
  // Dynamically load Google Fonts
  React.useEffect(() => {
    const link = document.createElement("link");
    link.href = `https://fonts.googleapis.com/css2?family=${headerFont.replace(/ /g, "+")}:wght@400;600;800&family=${bodyFont.replace(/ /g, "+")}:wght@400;500;700&display=swap`;
    link.rel = "stylesheet";
    document.head.appendChild(link);
    return () => {
      document.head.removeChild(link);
    };
  }, [headerFont, bodyFont]);

  return (
    <Card className="w-full bg-background/50 backdrop-blur-sm border-primary/20">
      <CardHeader>
        <CardTitle className="text-2xl font-bold">Typography Pairings</CardTitle>
        <CardDescription>We've selected these fonts to convey your brand's unique tone.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Headers */}
          <div className="space-y-4 p-6 rounded-xl bg-muted/50 border border-muted">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-1">Headers (H1 - H4)</p>
                <h3 className="text-3xl font-bold">{headerFont}</h3>
              </div>
              <a href={`https://fonts.google.com/specimen/${headerFont.replace(/ /g, "+")}`} target="_blank" rel="noreferrer" className="text-primary hover:text-primary/80">
                <ExternalLink className="w-5 h-5" />
              </a>
            </div>
            <div className="space-y-4 pt-4 border-t border-border/50" style={{ fontFamily: `"${headerFont}", sans-serif` }}>
              <h1 className="text-4xl font-extrabold leading-tight">The quick brown fox jumps over the lazy dog</h1>
              <h2 className="text-2xl font-bold leading-snug">The quick brown fox jumps over the lazy dog</h2>
              <h3 className="text-xl font-semibold leading-snug">The quick brown fox jumps over the lazy dog</h3>
            </div>
          </div>

          {/* Body */}
          <div className="space-y-4 p-6 rounded-xl bg-muted/50 border border-muted">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-1">Body Text</p>
                <h3 className="text-3xl font-bold">{bodyFont}</h3>
              </div>
              <a href={`https://fonts.google.com/specimen/${bodyFont.replace(/ /g, "+")}`} target="_blank" rel="noreferrer" className="text-primary hover:text-primary/80">
                <ExternalLink className="w-5 h-5" />
              </a>
            </div>
            <div className="space-y-4 pt-4 border-t border-border/50" style={{ fontFamily: `"${bodyFont}", sans-serif` }}>
              <p className="text-lg leading-relaxed">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam in dui mauris. Vivamus hendrerit arcu sed erat molestie vehicula. Sed auctor neque eu tellus rhoncus ut eleifend nibh porttitor.
              </p>
              <p className="text-base leading-relaxed text-muted-foreground">
                Ut in nulla enim. Phasellus molestie magna non est bibendum non venenatis nisl tempor. Suspendisse dictum feugiat nisl ut dapibus.
              </p>
            </div>
          </div>

        </div>
      </CardContent>
    </Card>
  );
}
