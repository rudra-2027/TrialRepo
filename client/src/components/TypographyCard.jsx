import React from "react";
import { Type, Eye } from "lucide-react";

export default function TypographyCard({ typography = ["Poppins", "Inter"] }) {
  const fonts = Array.isArray(typography)
    ? typography
    : [typography?.headingFont, typography?.bodyFont].filter(Boolean);
  const safeFonts = fonts.length > 0 ? fonts : ["Poppins", "Inter"];
  const headerFont = safeFonts[0];
  const bodyFont = safeFonts[1] || safeFonts[0];

  return (
    <div className="glass-panel rounded-2xl p-6 border border-slate-800 shadow-xl transition-all duration-300 hover:scale-[1.01] flex flex-col justify-between h-full">
      <div>
        <div className="flex items-center space-x-2 text-indigo-400 font-bold mb-4">
          <Type className="h-5 w-5" />
          <span className="text-xs uppercase tracking-wider font-mono">Typography Pairings</span>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {safeFonts.map((font, idx) => (
            <span
              key={idx}
              className="px-2.5 py-1 rounded-md text-xs font-semibold bg-slate-900 border border-slate-800 text-indigo-300"
            >
              {font} {idx === 0 ? "(Header)" : "(Body)"}
            </span>
          ))}
        </div>

        {/* Live Preview Block */}
        <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-4 space-y-3 relative overflow-hidden">
          <div className="absolute top-2 right-2 text-[9px] text-slate-600 uppercase font-mono flex items-center space-x-1">
            <Eye className="h-3 w-3" />
            <span>Live Preview</span>
          </div>

          {/* Header Preview */}
          <div>
            <span className="text-[9px] text-slate-500 font-bold uppercase tracking-widest block mb-0.5">Header Font Preview</span>
            <p 
              style={{ fontFamily: headerFont }} 
              className="text-lg font-bold text-slate-200 tracking-tight"
            >
              Making Brands Legendary
            </p>
          </div>

          {/* Body Preview */}
          <div className="pt-1.5 border-t border-slate-900">
            <span className="text-[9px] text-slate-500 font-bold uppercase tracking-widest block mb-0.5">Body Font Preview</span>
            <p 
              style={{ fontFamily: bodyFont }} 
              className="text-xs text-slate-400 font-light leading-relaxed"
            >
              Curating high-performance experiences that build trust with customers, tailored for modern responsive digital layouts.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-4 text-[10px] text-slate-500 font-light">
        Fonts are dynamically fetched from the Google Fonts library.
      </div>
    </div>
  );
}
