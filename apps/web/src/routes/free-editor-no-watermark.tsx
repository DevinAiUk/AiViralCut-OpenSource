import { createFileRoute } from "@tanstack/react-router";
import { MarketingLayout } from "../components/marketing/MarketingLayout";
import { Button } from "../components/ui/button";
import { Download, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/free-editor-no-watermark")({ component: FreeEditorNoWatermark });

function FreeEditorNoWatermark() {
  return (
    <MarketingLayout>
      <div className="bg-background py-24">
        <div className="container mx-auto px-4 max-w-5xl flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1">
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6">
              Free Video Editor with No Watermark
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              AIViral lets you export your videos in full 4K resolution completely free, with absolutely no watermarks. Never let a logo ruin your edit again.
            </p>
            <ul className="space-y-4 mb-8">
              <li className="flex items-center gap-3">
                <CheckCircle2 className="h-6 w-6 text-green-500" />
                <span className="text-lg">No Watermark on Exports</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 className="h-6 w-6 text-green-500" />
                <span className="text-lg">Up to 4K Resolution</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 className="h-6 w-6 text-green-500" />
                <span className="text-lg">100% Free Forever</span>
              </li>
            </ul>
            <Button size="lg" className="h-14 px-8 text-lg font-semibold rounded-full">
              <Download className="mr-2 h-5 w-5" />
              Download AIViral Now
            </Button>
          </div>
          <div className="flex-1">
            <div className="rounded-2xl border border-border/50 bg-card p-2 shadow-2xl relative">
               <div className="aspect-video bg-muted rounded-xl overflow-hidden relative flex items-center justify-center border border-border">
                  <div className="absolute inset-0 bg-black/10"></div>
                  <span className="font-bold text-4xl text-primary/30 rotate-[-15deg]">Your Clean Video Here</span>
                  {/* Fake export dialog */}
                  <div className="absolute bottom-4 right-4 bg-background border border-border p-3 rounded-lg shadow-lg flex flex-col gap-2">
                     <span className="text-xs font-bold text-green-500">Export Complete</span>
                     <span className="text-xs text-muted-foreground">Watermark: None</span>
                     <span className="text-xs text-muted-foreground">Resolution: 4K</span>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </MarketingLayout>
  );
}
