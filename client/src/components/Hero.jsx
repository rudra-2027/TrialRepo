import React from "react";
import { Layers, Shield, Palette, Target } from "lucide-react";

export default function Hero() {
  const agents = [
    { icon: <Layers className="text-cyan-400" />, label: "Discovery Agent", desc: "Audience Profiling" },
    { icon: <Target className="text-indigo-400" />, label: "Strategy Agent", desc: "Voice & Positioning" },
    { icon: <Palette className="text-pink-400" />, label: "Visual Agent", desc: "Colors & Typography" },
    { icon: <Shield className="text-emerald-400" />, label: "Validator Agent", desc: "Consistency Report" },
  ];

  return (
    <div className="relative overflow-hidden pt-12 pb-8 text-center">
      {/* Decorative Blur Spheres */}
      <div className="absolute top-0 left-1/2 -z-10 h-72 w-72 -translate-x-1/2 rounded-full bg-indigo-600/10 blur-[80px]" />
      <div className="absolute top-10 left-1/3 -z-10 h-48 w-48 rounded-full bg-violet-600/10 blur-[60px]" />

      {/* Modern Badge */}
      <div className="inline-flex items-center space-x-2 rounded-full border border-indigo-500/20 bg-indigo-500/5 px-3 py-1 text-xs text-indigo-300 backdrop-blur-sm transition-all hover:bg-indigo-500/10 cursor-default mb-6">
        <span className="flex h-2 w-2 rounded-full bg-indigo-400 animate-ping" />
        <span className="font-semibold tracking-wide uppercase">Buildathon Edition v2.0</span>
      </div>

      {/* Titles */}
      <h2 className="mx-auto max-w-4xl text-4xl font-outfit font-extrabold tracking-tight sm:text-6xl text-slate-50">
        OriginMint <span className="bg-gradient-to-r from-indigo-500 via-violet-500 to-emerald-500 bg-clip-text text-transparent">AI</span>
      </h2>
      <p className="mx-auto mt-4 max-w-2xl text-xl sm:text-2xl font-outfit font-bold tracking-tight text-indigo-200/90">
        Turn Your Startup Idea Into A Complete Brand Identity
      </p>
      
      {/* Description */}
      <p className="mx-auto mt-3 max-w-xl text-sm sm:text-base text-slate-400 leading-relaxed font-light">
        Deploy a collaborative team of intelligent AI Agents that ask context-aware questions, shape positioning, design typography and palettes, and validate compliance in real-time.
      </p>

      {/* Agents Quick Showcase */}
      <div className="mx-auto mt-8 grid max-w-4xl grid-cols-2 gap-4 px-4 sm:grid-cols-4 sm:px-6">
        {agents.map((agent, i) => (
          <div 
            key={i} 
            className="flex items-center space-x-3 rounded-xl border border-slate-800/80 bg-slate-900/40 p-3 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/60 hover:bg-slate-900/60 text-left"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-800 text-lg flex items-center justify-center">
              {agent.icon}
            </div>
            <div>
              <h4 className="text-xs font-semibold text-slate-300">{agent.label}</h4>
              <p className="text-[10px] text-slate-500">{agent.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
