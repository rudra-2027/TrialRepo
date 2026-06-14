import React, { useState } from "react";
import { Image, Copy, Check, Eye, Code, Loader2 } from "lucide-react";

export default function LogoPromptCard({ logoPrompt }) {
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState("prompt"); // "prompt" | "visualize"
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);

  const copyToClipboard = () => {
    if (!logoPrompt) return;
    navigator.clipboard?.writeText?.(logoPrompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const defaultPrompt = "Minimal futuristic logo with fitness and AI elements...";
  const promptText = logoPrompt || defaultPrompt;

  // Use Pollinations AI free image generation URL with the customized prompt
  const imageUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(
    promptText + ", high quality vector logo, flat design, white background"
  )}?width=400&height=400&nologo=true&private=true&seed=99`;

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    if (tab === "visualize") {
      setImgLoaded(false);
      setImgError(false);
    }
  };

  return (
    <div className="glass-panel rounded-2xl p-6 border border-slate-800 shadow-xl transition-all duration-300 hover:scale-[1.01] flex flex-col justify-between h-full min-h-[360px]">
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2 text-indigo-400 font-bold">
            <Image className="h-5 w-5" />
            <span className="text-xs uppercase tracking-wider font-mono">Logo Hub (Groq AI)</span>
          </div>

          {activeTab === "prompt" && (
            <button
              onClick={copyToClipboard}
              className="flex items-center space-x-1 px-2.5 py-1 text-xs rounded-md bg-slate-900 border border-slate-800 text-slate-300 hover:text-white transition"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  <span className="text-emerald-400 font-semibold">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy Prompt</span>
                </>
              )}
            </button>
          )}
        </div>

        {/* Content Body based on Active Tab */}
        <div className="min-h-[190px] flex flex-col justify-center">
          {activeTab === "prompt" ? (
            /* Tab 1: Code prompt box */
            <div className="relative rounded-xl border border-slate-800 bg-slate-950 p-4 font-mono text-xs text-indigo-200 leading-relaxed max-h-48 overflow-y-auto select-all w-full">
              <div className="flex items-center space-x-1.5 mb-2 border-b border-slate-900 pb-1.5 text-[10px] text-slate-500 font-semibold uppercase select-none">
                <span className="h-2 w-2 rounded-full bg-red-500" />
                <span className="h-2 w-2 rounded-full bg-yellow-500" />
                <span className="h-2 w-2 rounded-full bg-green-500" />
                <span className="ml-2 font-mono">DALL-E / Midjourney Prompt</span>
              </div>
              <p className="whitespace-pre-wrap">{promptText}</p>
            </div>
          ) : (
            /* Tab 2: Visual image box */
            <div className="relative rounded-xl border border-slate-850 bg-slate-900 overflow-hidden flex items-center justify-center h-44 w-full">
              {!imgLoaded && !imgError && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/80 text-slate-400 z-10 space-y-2">
                  <Loader2 className="h-6 w-6 text-indigo-500 animate-spin" />
                  <span className="text-[10px] font-mono tracking-widest text-indigo-400">GROQ AI RENDERING...</span>
                </div>
              )}

              {imgError && (
                <div className="absolute inset-0 flex items-center justify-center bg-slate-950 text-xs text-rose-400 p-4 text-center">
                  Failed to render visual. Try toggling back to prompt or check your connection.
                </div>
              )}

              <img
                src={imageUrl}
                alt="AI Generated Brand Logo"
                onLoad={() => setImgLoaded(true)}
                onError={() => {
                  setImgLoaded(true);
                  setImgError(true);
                }}
                className={`max-h-full max-w-full object-contain rounded-lg transition-opacity duration-500 ${
                  imgLoaded && !imgError ? "opacity-100" : "opacity-0"
                }`}
              />
            </div>
          )}
        </div>
      </div>

      {/* Tabs at the bottom */}
      <div className="mt-5 pt-3 border-t border-slate-900">
        <div className="flex bg-slate-950 p-1 rounded-lg border border-slate-900">
          <button
            onClick={() => handleTabChange("prompt")}
            className={`flex-1 flex items-center justify-center space-x-1.5 py-1.5 rounded-md text-xs font-semibold tracking-wide transition-all ${
              activeTab === "prompt"
                ? "bg-indigo-600 text-white shadow-md"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <Code className="h-3.5 w-3.5" />
            <span>Prompt</span>
          </button>
          
          <button
            onClick={() => handleTabChange("visualize")}
            className={`flex-1 flex items-center justify-center space-x-1.5 py-1.5 rounded-md text-xs font-semibold tracking-wide transition-all ${
              activeTab === "visualize"
                ? "bg-indigo-600 text-white shadow-md"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <Eye className="h-3.5 w-3.5" />
            <span>Visualize</span>
          </button>
        </div>
      </div>
    </div>
  );
}
