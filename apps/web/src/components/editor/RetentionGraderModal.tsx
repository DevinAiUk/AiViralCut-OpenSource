import React, { useState } from 'react';
import { 
  X, 
  Flame, 
  Sparkles, 
  TrendingUp, 
  Scissors, 
  Volume2, 
  Type, 
  Maximize2, 
  CheckCircle2, 
  AlertTriangle, 
  Check, 
  Wand2, 
  ArrowRight, 
  Zap, 
  ShieldCheck 
} from 'lucide-react';
import { useEditor } from './EditorContext';
import { evaluateOpeningRetention, applyAutoHookOptimization } from '../../lib/analytics/retentionGrader';

interface RetentionGraderModalProps {
  open: boolean;
  onClose: () => void;
}

export function RetentionGraderModal({ open, onClose }: RetentionGraderModalProps) {
  const { clips, setClips, media, setMedia } = useEditor();
  const [successNotice, setSuccessNotice] = useState<string | null>(null);

  if (!open) return null;

  const evaluation = evaluateOpeningRetention(clips, media);
  const { totalScore, grade, predictedRetentionRate, verdict, metrics } = evaluation;

  const handleApplyOptimization = () => {
    applyAutoHookOptimization(clips, setClips, media, setMedia);
    setSuccessNotice('1-Click Viral Auto-Hook Applied! Opening Whoosh SFX (0.0s), 118% Zoom Cut (1.2s), and instant Kinetic Text (0.1s) injected.');
    setTimeout(() => setSuccessNotice(null), 4000);
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-emerald-400 border-emerald-500 bg-emerald-500/10';
    if (score >= 75) return 'text-cyan-400 border-cyan-500 bg-cyan-500/10';
    if (score >= 55) return 'text-amber-400 border-amber-500 bg-amber-500/10';
    return 'text-rose-400 border-rose-500 bg-rose-500/10';
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-card border border-border/70 rounded-2xl w-full max-w-2xl shadow-2xl overflow-hidden flex flex-col max-h-[88vh] animate-in fade-in zoom-in-95 duration-150">
        
        {/* Header */}
        <div className="h-14 border-b border-border px-6 flex items-center justify-between bg-muted/20">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-orange-500/20 text-orange-400 flex items-center justify-center">
              <Flame className="w-5 h-5 fill-current" />
            </div>
            <div>
              <h2 className="font-bold text-base text-foreground flex items-center gap-2">
                Viral Hook Retention Grader
                <span className="text-[10px] bg-orange-500/20 text-orange-400 px-2 py-0.5 rounded-full font-mono font-bold">
                  3-Second Algorithmic Engine
                </span>
              </h2>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="w-8 h-8 rounded-lg hover:bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-5">
          
          {/* Success Notice */}
          {successNotice && (
            <div className="p-3 bg-emerald-500/15 border border-emerald-500/30 rounded-xl text-xs text-emerald-300 flex items-center gap-2 animate-in fade-in">
              <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
              <span>{successNotice}</span>
            </div>
          )}

          {/* Top Overall Scorecard Card */}
          <div className="p-5 rounded-2xl border bg-gradient-to-br from-muted/30 via-background to-muted/20 flex items-center justify-between gap-6 border-border/80">
            <div className="space-y-1.5 flex-1">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Opening Hook Strength
                </span>
                <span className={'px-2 py-0.5 rounded text-xs font-black font-mono border ' + getScoreColor(totalScore)}>
                  GRADE {grade}
                </span>
              </div>
              <div className="text-lg font-bold text-foreground">
                {verdict}
              </div>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <TrendingUp className="w-4 h-4 text-emerald-400" />
                <span>Estimated 3-Second View-Through Rate: <strong className="text-emerald-400 font-mono">{predictedRetentionRate}%</strong></span>
              </div>
            </div>

            {/* Score Radial Ring */}
            <div className="flex flex-col items-center justify-center w-24 h-24 rounded-full border-4 border-primary/20 bg-background relative shadow-xl flex-shrink-0">
              <span className="text-2xl font-black font-mono text-foreground leading-none">{totalScore}</span>
              <span className="text-[9px] font-bold text-muted-foreground uppercase mt-0.5">out of 100</span>
            </div>
          </div>

          {/* 3-Second Visual Timeline Micro-Map */}
          <div className="p-4 rounded-xl border border-border/70 bg-muted/10 space-y-2">
            <div className="flex justify-between text-[11px] font-mono text-muted-foreground">
              <span className="font-bold text-foreground">Opening 3.0s Attention Sequence:</span>
              <span>0.0s ────── 1.0s ────── 2.0s ────── 3.0s</span>
            </div>

            {/* Timeline Layer Bars */}
            <div className="h-10 bg-black/40 rounded-lg p-1.5 flex flex-col justify-between relative overflow-hidden border border-border/50">
              {/* Visual Cuts Marker */}
              <div className="flex items-center h-3 w-full relative">
                <span className="text-[8px] font-mono text-cyan-400 mr-2">V1/V2:</span>
                <div className="flex-1 h-2 bg-muted/30 rounded relative">
                  <div className="absolute left-0 top-0 bottom-0 w-[40%] bg-cyan-500/40 rounded-l" />
                  <div className="absolute left-[40%] top-0 bottom-0 w-1 bg-white" title="Cut point at 1.2s" />
                  <div className="absolute left-[41%] top-0 bottom-0 right-0 bg-purple-500/40 rounded-r" />
                </div>
              </div>

              {/* Text Marker */}
              <div className="flex items-center h-3 w-full relative">
                <span className="text-[8px] font-mono text-yellow-400 mr-2">T1:</span>
                <div className="flex-1 h-2 bg-muted/30 rounded relative">
                  <div className="absolute left-[3%] top-0 bottom-0 w-[60%] bg-yellow-500/50 rounded" title="Kinetic Captions active" />
                </div>
              </div>
            </div>
          </div>

          {/* 4 Quantitative Metric Cards Grid */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              4 Quantitative Retention Audits
            </h3>

            <div className="grid grid-cols-2 gap-3">
              {/* 1. Pacing & Cut Frequency */}
              <MetricCard 
                icon={<Scissors className="w-4 h-4 text-cyan-400" />}
                metric={metrics.pacing}
              />

              {/* 2. Immediate Text Presence */}
              <MetricCard 
                icon={<Type className="w-4 h-4 text-yellow-400" />}
                metric={metrics.textPresence}
              />

              {/* 3. Audio Energy & Transient Spike */}
              <MetricCard 
                icon={<Volume2 className="w-4 h-4 text-purple-400" />}
                metric={metrics.audioEnergy}
              />

              {/* 4. Motion Vector Density */}
              <MetricCard 
                icon={<Maximize2 className="w-4 h-4 text-emerald-400" />}
                metric={metrics.motionDensity}
              />
            </div>
          </div>

          {/* Action Footer */}
          <div className="pt-2 border-t border-border/50 flex items-center justify-between">
            <div className="text-[11px] text-muted-foreground">
              Evaluated in real-time from active timeline composition
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={onClose}
                className="px-4 py-2 text-xs font-semibold text-muted-foreground hover:text-foreground"
              >
                Close
              </button>

              <button
                onClick={handleApplyOptimization}
                className="px-5 py-2.5 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-400 hover:to-amber-400 text-black text-xs font-bold rounded-xl transition-all shadow-lg shadow-orange-500/20 flex items-center gap-2 hover:scale-105"
              >
                <Zap className="w-4 h-4 fill-current" />
                1-Click Viral Auto-Hook (Boost to A+)
              </button>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}

function MetricCard({ icon, metric }: { icon: React.ReactNode; metric: any }) {
  const isPassed = metric.status === 'passed';

  return (
    <div className={'p-3.5 rounded-xl border transition-all flex flex-col justify-between gap-2 ' + (
      isPassed 
        ? 'border-emerald-500/30 bg-emerald-500/5' 
        : 'border-amber-500/30 bg-amber-500/5'
    )}>
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-2">
          {icon}
          <span className="text-xs font-bold text-foreground">{metric.name}</span>
        </div>
        <span className={'text-xs font-mono font-bold px-1.5 py-0.5 rounded ' + (
          isPassed ? 'text-emerald-400 bg-emerald-500/20' : 'text-amber-400 bg-amber-500/20'
        )}>
          {metric.score}/25
        </span>
      </div>

      <div className="space-y-1 text-xs">
        <div className="text-[11px] font-mono text-muted-foreground flex justify-between">
          <span>Actual: <strong>{metric.measurement}</strong></span>
          <span className="opacity-70">{metric.target}</span>
        </div>
        <p className="text-[11px] text-muted-foreground leading-relaxed">
          {metric.explanation}
        </p>
        {metric.recommendation && (
          <div className="text-[10px] font-semibold text-amber-400/90 pt-0.5">
            Fix: {metric.recommendation}
          </div>
        )}
      </div>
    </div>
  );
}
