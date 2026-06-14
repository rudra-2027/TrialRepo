import React, { useState } from "react";
import { Palette, Copy, Check } from "lucide-react";

export default function ColorPaletteCard({ colors = [] }) {
  const [copiedIndex, setCopiedIndex] = useState(null);

  const copyToClipboard = (color, index) => {
    navigator.clipboard?.writeText?.(color);
    setCopiedIndex(index);
    setTimeout(() => {
      setCopiedIndex(null);
    }, 2000);
  };

  // Safe check if colors is empty
  const colorList = (colors.length > 0 ? colors : ["#4F46E5", "#7C3AED", "#0F172A", "#1E293B", "#22C55E"])
    .map((color) => (typeof color === "string" ? color : color?.hex))
    .filter(Boolean);

  return (
    <div className="glass-panel rounded-2xl p-6 border border-slate-800 shadow-xl transition-all duration-300 hover:scale-[1.01] flex flex-col justify-between h-full">
      <div>
        <div className="flex items-center space-x-2 text-indigo-400 font-bold mb-5">
          <Palette className="h-5 w-5" />
          <span className="text-xs uppercase tracking-wider font-mono">Color Palette</span>
        </div>

        {/* Colors Row */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3.5">
          {colorList.map((color, idx) => (
            <div 
              key={idx} 
              className="flex flex-col items-center p-2 rounded-xl bg-slate-900/50 border border-slate-800 hover:border-slate-700/60 transition group relative"
            >
              {/* Color Block */}
              <div
                style={{ backgroundColor: color }}
                className="w-full h-14 sm:h-16 rounded-lg shadow-inner transition duration-300 group-hover:scale-[1.03]"
              />
              
              {/* Hex label */}
              <span className="text-[10px] font-mono text-slate-400 font-semibold mt-2 select-all">
                {color.toUpperCase()}
              </span>

              {/* Copy Overlay Button */}
              <button
                onClick={() => copyToClipboard(color, idx)}
                className="absolute top-3 right-3 p-1 rounded-md bg-slate-950/80 text-slate-300 hover:text-white border border-slate-800 opacity-0 group-hover:opacity-100 transition-opacity"
                title="Copy Hex Code"
              >
                {copiedIndex === idx ? (
                  <Check className="h-3 w-3 text-emerald-400" />
                ) : (
                  <Copy className="h-3 w-3" />
                )}
              </button>

              {/* Mobile tap copy helper button */}
              <button
                onClick={() => copyToClipboard(color, idx)}
                className="mt-1.5 w-full flex items-center justify-center space-x-1 py-1 rounded bg-slate-800 hover:bg-slate-700 border border-slate-700/50 text-[9px] text-slate-300 transition sm:hidden"
              >
                {copiedIndex === idx ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-5 text-[10px] text-slate-500 font-light flex items-center justify-between">
        <span>Hover color chips to quickly copy hex codes.</span>
      </div>
    </div>
  );
}
