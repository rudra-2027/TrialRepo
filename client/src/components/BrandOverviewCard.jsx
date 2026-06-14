import React from "react";
import { Award, Compass, Target } from "lucide-react";

export default function BrandOverviewCard({ brandName, mission, audience }) {
  return (
    <div className="glass-panel-glow rounded-2xl p-6 border border-slate-700/50 shadow-2xl relative overflow-hidden transition-all duration-300 hover:scale-[1.01]">
      {/* Decorative gradient corner */}
      <div className="absolute top-0 right-0 h-16 w-16 bg-gradient-to-br from-indigo-500/10 to-violet-500/20 rounded-bl-3xl" />
      
      <div className="flex items-center space-x-2 text-indigo-400 font-bold mb-4">
        <Award className="h-5 w-5" />
        <span className="text-xs uppercase tracking-wider font-mono">Brand Overview</span>
      </div>

      <div className="space-y-4">
        {/* Brand Name */}
        <div>
          <span className="text-xs text-slate-500 font-medium uppercase tracking-wider block">Identity Name</span>
          <h3 className="text-2xl sm:text-3xl font-outfit font-extrabold text-slate-50 tracking-tight mt-1 bg-gradient-to-r from-slate-50 to-slate-200 bg-clip-text">
            {brandName}
          </h3>
        </div>

        {/* Brand Mission */}
        <div>
          <span className="text-xs text-slate-500 font-medium uppercase tracking-wider block">Core Mission</span>
          <p className="text-sm text-slate-300 font-light mt-1.5 leading-relaxed">
            {mission}
          </p>
        </div>

        {/* Target Audience */}
        <div className="pt-2">
          <span className="text-xs text-slate-500 font-medium uppercase tracking-wider block mb-1.5">Target Audience</span>
          <div className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-300 font-medium">
            <Target className="text-violet-400 shrink-0 h-4 w-4" />
            <span>{audience}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
