import { createFileRoute } from "@tanstack/react-router";
import { MarketingLayout } from "../components/marketing/MarketingLayout";
import { ComparisonTable } from "../components/marketing/ComparisonTable";
import { Button } from "../components/ui/button";
import { Download } from "lucide-react";

export const Route = createFileRoute("/compare-capcut")({ component: CompareCapCut });

function CompareCapCut() {
  return (
    <MarketingLayout>
      <div className="bg-background pt-24 pb-12">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
            The Best CapCut Alternative in 2026
          </h1>
          <p className="text-xl text-muted-foreground mb-8">
            CapCut Pro is now $19.99/mo and basic features are paywalled. AIViral is the open-source, local-first alternative with free auto-captions and zero watermarks.
          </p>
          <Button size="lg" className="h-14 px-8 text-lg font-semibold rounded-full">
            <Download className="mr-2 h-5 w-5" />
            Switch to AIViral for Free
          </Button>
        </div>
      </div>
      <ComparisonTable />
    </MarketingLayout>
  );
}
