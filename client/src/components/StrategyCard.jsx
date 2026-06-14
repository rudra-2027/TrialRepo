import React from "react";
import { TrendingUp, CheckCircle } from "lucide-react";

export default function StrategyCard({ voice, positioning, consistencyScore = 95 }) {
  const voiceTags = Array.isArray(voice)
    ? voice
    : voice
      ? voice.split(",").map((v) => v.trim())
      : ["Friendly", "Expert", "Bold"];

  // Radial configurations for the consistency score circular gauge
  const radius = 28;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (consistencyScore / 100) * circumference;

  return (
    <div className="glass-panel rounded-2xl p-6 border border-slate-800 shadow-xl relative overflow-hidden transition-all duration-300 hover:scale-[1.01] flex flex-col justify-between h-full">
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2 text-indigo-400 font-bold">
            <TrendingUp className="h-5 w-5" />
            <span className="text-xs uppercase tracking-wider font-mono">Brand Strategy</span>
          </div>
          
          {/* Consistency Score Badge */}
          <div className="flex items-center space-x-1 px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] font-mono">
            <CheckCircle className="shrink-0 h-3 w-3" />
            <span>Aligned</span>
          </div>
        </div>

        <div className="space-y-4">
          {/* Brand Voice */}
          <div>
            <span className="text-xs text-slate-500 font-medium uppercase tracking-wider block mb-2">Brand Voice</span>
            <div className="flex flex-wrap gap-2">
              {voiceTags.map((tag, i) => (
                <span
                  key={i}
                  className="px-2.5 py-1 rounded-md text-xs font-semibold bg-slate-900 border border-slate-800 text-indigo-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Brand Positioning */}
          <div>
            <span className="text-xs text-slate-500 font-medium uppercase tracking-wider block">Brand Positioning</span>
            <p className="text-sm text-slate-300 font-light mt-1.5 leading-relaxed italic">
              "{positioning}"
            </p>
          </div>
        </div>
      </div>

      {/* Brand Consistency Score Gauge */}
      <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between">
        <div>
          <h4 className="text-xs font-semibold text-slate-200">Consistency Score</h4>
          <p className="text-[10px] text-slate-500 font-light mt-0.5">Calculated across agents</p>
        </div>

        <div className="relative flex items-center justify-center h-16 w-16 shrink-0">
          <svg className="h-16 w-16 -rotate-90">
            {/* Background Track Ring */}
            <circle
              className="text-slate-800"
              strokeWidth="4"
              stroke="currentColor"
              fill="transparent"
              r={radius}
              cx="32"
              cy="32"
            />
            {/* Foreground Progress Ring */}
            <circle
              className="text-emerald-500 transition-all duration-1000 ease-out"
              strokeWidth="4"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              stroke="currentColor"
              fill="transparent"
              r={radius}
              cx="32"
              cy="32"
            />
          </svg>
          <div className="absolute flex flex-col items-center">
            <span className="text-sm font-extrabold font-mono text-slate-100">{consistencyScore}%</span>
          </div>
        </div>
      </div>
    </div>
  );
}
