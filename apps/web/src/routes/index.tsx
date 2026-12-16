import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "../components/marketing/Hero";
import { ComparisonTable } from "../components/marketing/ComparisonTable";
import { AssetEngineShowcase } from "../components/marketing/AssetEngineShowcase";
import { MarketingLayout } from "../components/marketing/MarketingLayout";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return (
    <MarketingLayout>
      <div className="flex flex-col min-h-screen">
        <Hero />
        <ComparisonTable />
        <AssetEngineShowcase />
      </div>
    </MarketingLayout>
  );
}
