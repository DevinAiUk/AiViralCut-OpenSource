import { createFileRoute } from "@tanstack/react-router";
import { MarketingLayout } from "../components/marketing/MarketingLayout";
import changelogData from "../data/changelog.json";
import { Circle, GitCommit } from "lucide-react";

export const Route = createFileRoute("/changelog")({
  component: ChangelogRoute,
});

function ChangelogRoute() {
  return (
    <MarketingLayout>
      <div className="min-h-screen bg-background pt-24 pb-24 relative">
        <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-primary/10 to-transparent pointer-events-none -z-10" />
        
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="text-center mb-16 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
              Changelog
            </h1>
            <p className="text-xl text-muted-foreground">
              Follow our journey as we build the ultimate open-source video editor.
            </p>
          </div>

          <div className="relative border-l-2 border-primary/20 ml-4 md:ml-8 space-y-12">
            {changelogData.versions.map((entry: any, index: number) => {
              const date = new Date(entry.date).toLocaleDateString('en-US', {
                year: 'numeric', month: 'long', day: 'numeric'
              });
              
              return (
                <div key={index} className="relative pl-8 md:pl-12 animate-in fade-in slide-in-from-bottom-8 duration-700" style={{ animationDelay: `${index * 100}ms` }}>
                  {/* Timeline Dot */}
                  <div className="absolute -left-[11px] top-1.5 h-5 w-5 rounded-full bg-background border-4 border-primary flex items-center justify-center">
                    {index === 0 && <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />}
                  </div>
                  
                  <div className="flex items-center space-x-3 mb-2">
                    <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-sm font-semibold text-primary">
                      v{entry.version}
                    </span>
                    <span className="text-sm font-medium text-muted-foreground flex items-center">
                      <GitCommit className="w-4 h-4 mr-1" />
                      {date}
                    </span>
                  </div>
                  
                  <div className="bg-card border border-border/50 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                    <p className="text-lg text-foreground whitespace-pre-wrap">{entry.message}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </MarketingLayout>
  );
}
