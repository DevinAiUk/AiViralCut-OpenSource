import * as React from "react";
import { createFileRoute } from "@tanstack/react-router";
import { MarketingLayout } from "../components/marketing/MarketingLayout";
import { MissionForm } from "../components/brand-generator/MissionForm";
import { BrandBible } from "../components/brand-generator/BrandBible";

export const Route = createFileRoute("/brand-generator")({
  component: BrandGeneratorRoute,
});

function BrandGeneratorRoute() {
  const [mission, setMission] = React.useState<string | null>(null);
  const [isLoading, setIsLoading] = React.useState(false);

  const handleGenerate = (newMission: string) => {
    setIsLoading(true);
    // Simulate API delay for generation
    setTimeout(() => {
      setMission(newMission);
      setIsLoading(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 2000);
  };

  return (
    <MarketingLayout>
      <div className="min-h-screen bg-background pt-24 pb-12 px-4 relative overflow-hidden">
        {/* Decorative background blurs */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-purple-500/20 blur-[120px] rounded-full pointer-events-none -z-10" />
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-cyan-500/10 blur-[120px] rounded-full pointer-events-none -z-10" />

        <div className="container mx-auto">
          {!mission ? (
            <MissionForm onSubmit={handleGenerate} isLoading={isLoading} />
          ) : (
            <BrandBible mission={mission} />
          )}
        </div>
      </div>
    </MarketingLayout>
  );
}
