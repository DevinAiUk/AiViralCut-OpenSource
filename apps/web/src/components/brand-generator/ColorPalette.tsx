import * as React from "react";
import { Check, Copy } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";

interface ColorSwatch {
  hex: string;
  usage: string;
}

interface ColorPaletteProps {
  colors: ColorSwatch[];
}

export function ColorPalette({ colors }: ColorPaletteProps) {
  const [copiedIndex, setCopiedIndex] = React.useState<number | null>(null);

  const handleCopy = (hex: string, index: number) => {
    navigator.clipboard.writeText(hex);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <Card className="w-full bg-background/50 backdrop-blur-sm border-primary/20">
      <CardHeader>
        <CardTitle className="text-2xl font-bold">Brand Color Palette</CardTitle>
        <CardDescription>Click any swatch to copy the HEX code.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {colors.map((color, idx) => (
            <div key={idx} className="flex flex-col space-y-3 group cursor-pointer" onClick={() => handleCopy(color.hex, idx)}>
              <div 
                className="w-full h-32 rounded-xl shadow-md transition-transform transform group-hover:scale-105 group-hover:shadow-xl relative flex items-center justify-center"
                style={{ backgroundColor: color.hex }}
              >
                {copiedIndex === idx ? (
                  <div className="bg-background/80 backdrop-blur-md rounded-full p-2 text-primary animate-in zoom-in duration-200">
                    <Check className="w-6 h-6" />
                  </div>
                ) : (
                  <div className="bg-background/80 backdrop-blur-md rounded-full p-2 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <Copy className="w-6 h-6" />
                  </div>
                )}
              </div>
              <div className="text-center">
                <p className="font-mono font-semibold text-lg uppercase tracking-wider">{color.hex}</p>
                <p className="text-sm text-muted-foreground">{color.usage}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
