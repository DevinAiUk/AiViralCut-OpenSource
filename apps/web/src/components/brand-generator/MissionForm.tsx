import * as React from "react";
import { Button } from "../ui/button";
import { Textarea } from "../ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Wand2 } from "lucide-react";

interface MissionFormProps {
  onSubmit: (mission: string) => void;
  isLoading: boolean;
}

export function MissionForm({ onSubmit, isLoading }: MissionFormProps) {
  const [mission, setMission] = React.useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mission.trim()) {
      onSubmit(mission);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto mt-12 animate-in fade-in slide-in-from-bottom-8 duration-700">
      <Card className="backdrop-blur-sm bg-background/60 border-primary/20 shadow-2xl">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-cyan-400">
            Brand Identity Generator
          </CardTitle>
          <CardDescription className="text-lg mt-2">
            Describe your company's mission, audience, and core values. We'll generate a comprehensive Brand Bible for you.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <Textarea
              placeholder="e.g. We are building an AI-powered video editor for content creators who want professional results without the steep learning curve. Our values are speed, creativity, and accessibility."
              className="min-h-[150px] text-lg resize-y p-4 bg-background/50 focus-visible:ring-primary/50"
              value={mission}
              onChange={(e) => setMission(e.target.value)}
              disabled={isLoading}
            />
            <Button 
              type="submit" 
              className="w-full h-14 text-lg font-semibold rounded-xl bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-500 hover:to-cyan-500 transition-all shadow-lg hover:shadow-cyan-500/25"
              disabled={isLoading || !mission.trim()}
            >
              {isLoading ? (
                <>
                  <Wand2 className="mr-2 h-5 w-5 animate-spin" />
                  Analyzing brand essence...
                </>
              ) : (
                <>
                  <Wand2 className="mr-2 h-5 w-5" />
                  Generate Brand Identity
                </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
