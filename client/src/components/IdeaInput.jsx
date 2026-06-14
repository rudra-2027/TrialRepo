import React from "react";
import { ArrowRight, Zap, BookOpen, Heart, Anchor } from "lucide-react";

export default function IdeaInput({ idea, setIdea, onSubmit, loading }) {
  const suggestions = [
    { text: "AI-powered fitness coach for busy professionals", icon: <Heart className="h-3.5 w-3.5 text-rose-400" /> },
    { text: "An AI platform that teaches coding through gamification", icon: <BookOpen className="h-3.5 w-3.5 text-sky-400" /> },
    { text: "A luxury plant-based meal delivery service for families", icon: <Anchor className="h-3.5 w-3.5 text-amber-400" /> },
  ];

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (idea.trim()) onSubmit();
    }
  };

  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6">
      <div className="glass-panel rounded-2xl p-6 shadow-xl border border-slate-800">
        <label htmlFor="startup-idea" className="block text-sm font-semibold text-slate-300 mb-2 flex items-center space-x-1.5">
          <Zap className="h-4 w-4 text-indigo-400 animate-bounce" />
          <span>Define Your Startup Idea</span>
        </label>
        
        <textarea
          id="startup-idea"
          rows="4"
          value={idea}
          onChange={(e) => setIdea(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={loading}
          className="w-full rounded-xl border border-slate-700 bg-slate-900/60 p-4 text-sm text-slate-100 placeholder-slate-500 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-colors disabled:opacity-50"
          placeholder="Describe your startup idea in detail..."
        />
        
        <div className="mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          {/* Example Suggestions */}
          <div className="flex flex-col space-y-1.5">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Need inspiration? Try:</span>
            <div className="flex flex-wrap gap-2">
              {suggestions.map((s, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setIdea(s.text)}
                  disabled={loading}
                  className="flex items-center space-x-1 px-3 py-1.5 rounded-lg border border-slate-800 bg-slate-900 hover:bg-slate-800 hover:border-slate-700 text-xs text-slate-300 transition duration-200"
                >
                  {s.icon}
                  <span className="truncate max-w-[200px] sm:max-w-[300px]">{s.text}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Action Button */}
          <div className="shrink-0 flex items-end justify-end">
            <button
              onClick={onSubmit}
              disabled={!idea.trim() || loading}
              className="w-full sm:w-auto relative inline-flex items-center justify-center space-x-2 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-500/20 hover:from-indigo-600 hover:to-violet-700 hover:shadow-indigo-500/30 active:scale-[0.98] transition-all disabled:opacity-50 disabled:pointer-events-none disabled:shadow-none"
            >
              {loading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  <span>Spawning Agents...</span>
                </>
              ) : (
                <>
                  <span>Generate Brand</span>
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
