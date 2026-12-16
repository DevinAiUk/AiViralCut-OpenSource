import { createFileRoute, Link } from "@tanstack/react-router";
import { MarketingLayout } from "../components/marketing/MarketingLayout";
import { Button } from "../components/ui/button";
import { Check } from "lucide-react";

export const Route = createFileRoute("/pricing")({ component: Pricing });

function Pricing() {
  return (
    <MarketingLayout>
      <div className="py-24 bg-background">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4 text-foreground">
              Simple, transparent pricing
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              No hidden fees. No paywalls on essential features. No watermarks.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Free Tier */}
            <div className="rounded-3xl border border-border/50 bg-card p-8 shadow-sm">
              <h2 className="text-2xl font-bold mb-2">Free</h2>
              <div className="text-muted-foreground mb-6">Everything you need to edit offline.</div>
              <div className="mb-6">
                <span className="text-5xl font-extrabold">$0</span>
                <span className="text-muted-foreground">/forever</span>
              </div>
              <Button className="w-full mb-8 h-12 text-lg rounded-xl" variant="outline">
                Download Free
              </Button>
              <ul className="space-y-4">
                <li className="flex items-center gap-3">
                  <Check className="h-5 w-5 text-green-500" />
                  <span>Local export, <strong>no watermark</strong></span>
                </li>
                <li className="flex items-center gap-3">
                  <Check className="h-5 w-5 text-green-500" />
                  <span>Local Whisper auto-captions</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check className="h-5 w-5 text-green-500" />
                  <span>Silence/jump-cut removal</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check className="h-5 w-5 text-green-500" />
                  <span>Base asset library (Pexels, Pixabay, Freesound)</span>
                </li>
              </ul>
            </div>

            {/* Pro Tier */}
            <div className="rounded-3xl border-2 border-primary bg-card p-8 shadow-xl relative">
              <div className="absolute top-0 right-8 transform -translate-y-1/2">
                <span className="bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  Recommended
                </span>
              </div>
              <h2 className="text-2xl font-bold mb-2">Pro</h2>
              <div className="text-muted-foreground mb-6">For creators who need AI generation.</div>
              <div className="mb-6">
                <span className="text-5xl font-extrabold">$12</span>
                <span className="text-muted-foreground">/month</span>
              </div>
              <Button className="w-full mb-8 h-12 text-lg rounded-xl">
                Start 14-Day Free Trial
              </Button>
              <ul className="space-y-4">
                <li className="flex items-center gap-3">
                  <Check className="h-5 w-5 text-primary" />
                  <span className="font-medium">Everything in Free, plus:</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check className="h-5 w-5 text-primary" />
                  <span>Cloud GPU model sync for faster generation</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check className="h-5 w-5 text-primary" />
                  <span>Premium kinetic caption presets</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check className="h-5 w-5 text-primary" />
                  <span>ElevenLabs AI music, SFX & voice generation</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check className="h-5 w-5 text-primary" />
                  <span>Full commercial rights on AI assets</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="mt-16 text-center">
            <h3 className="text-2xl font-bold mb-4">Teams & Agencies</h3>
            <p className="text-muted-foreground mb-6">Need shared brand kits and multi-editor collaboration?</p>
            <Button variant="outline" className="rounded-full">Contact Sales</Button>
          </div>
        </div>
      </div>
    </MarketingLayout>
  );
}
