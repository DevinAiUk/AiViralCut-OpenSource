import * as React from "react";
import { ColorPalette } from "./ColorPalette";
import { TypographyPreview } from "./TypographyPreview";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Download, Share2 } from "lucide-react";

interface BrandBibleProps {
  mission: string;
}

export function BrandBible({ mission }: BrandBibleProps) {
  // Mock data generator based on mission length to create a deterministic-feeling but dynamic result
  const mockColors = [
    { hex: "#00d2ff", usage: "Cyber Cyan / Neon Glow & Active Hooks" },
    { hex: "#2563eb", usage: "Electric Cobalt / Core Brand Identity" },
    { hex: "#090d16", usage: "Deep Obsidian / Ultra-Dark NLE Canvas" },
    { hex: "#00f2fe", usage: "Neon Aqua / High-Energy Accents" },
    { hex: "#1e293b", usage: "Cyber Slate / Timeline & Panel Borders" },
  ];

  const mockHeaderFont = "Outfit";
  const mockBodyFont = "Inter";

  return (
    <div className="w-full max-w-5xl mx-auto mt-8 space-y-8 animate-in fade-in zoom-in-95 duration-700">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 border-b border-border/50 pb-6">
        <div>
          <h1 className="text-4xl md:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500">
            Your Brand Bible
          </h1>
          <p className="text-xl text-muted-foreground mt-2 max-w-3xl">
            Generated from your mission: <span className="italic text-foreground/80">"{mission.length > 80 ? mission.substring(0, 80) + '...' : mission}"</span>
          </p>
        </div>
        <div className="flex space-x-3 mt-6 md:mt-0">
          <Button variant="outline" className="h-12 px-6">
            <Share2 className="mr-2 h-4 w-4" /> Share
          </Button>
          <Button className="h-12 px-6 bg-primary text-primary-foreground hover:bg-primary/90">
            <Download className="mr-2 h-4 w-4" /> Export Assets
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Primary Logo Card */}
        <Card className="bg-background/50 backdrop-blur-sm border-primary/20 overflow-hidden">
          <CardHeader>
            <CardTitle>Primary Logo</CardTitle>
            <CardDescription>Your main brand identifier</CardDescription>
          </CardHeader>
          <CardContent className="flex justify-center items-center p-8 bg-gradient-to-br from-background to-muted/50">
            <img src="/logo.png" alt="Primary Logo" className="w-64 h-64 object-contain rounded-2xl shadow-2xl transition-transform hover:scale-105 duration-300" />
          </CardContent>
        </Card>

        {/* Secondary Mark Card */}
        <Card className="bg-background/50 backdrop-blur-sm border-primary/20 overflow-hidden">
          <CardHeader>
            <CardTitle>Logomark</CardTitle>
            <CardDescription>Secondary icon for avatars and favicons</CardDescription>
          </CardHeader>
          <CardContent className="flex justify-center items-center p-8 bg-gradient-to-br from-background to-muted/50">
            <img src="/logo-500.png" alt="Secondary Logomark" className="w-48 h-48 object-contain rounded-2xl shadow-2xl transition-transform hover:scale-105 duration-300" />
          </CardContent>
        </Card>
      </div>

      <ColorPalette colors={mockColors} />
      
      <TypographyPreview headerFont={mockHeaderFont} bodyFont={mockBodyFont} />

    </div>
  );
}
