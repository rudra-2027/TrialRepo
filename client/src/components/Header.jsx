import React, { useState } from "react";
import { Cpu, History, Moon, Sun } from "lucide-react";

export default function Header({ 
  recentSearches = [], 
  onSelectSearch, 
  demoMode, 
  setDemoMode,
  darkMode,
  setDarkMode
}) {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-800 bg-slate-950/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Brand Logo */}
        <div className="flex items-center space-x-3 cursor-pointer" onClick={() => window.location.reload()}>
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 shadow-lg shadow-indigo-500/20">
            <Cpu className="h-5 w-5 text-white animate-pulse" />
          </div>
          <div>
            <h1 className="text-xl font-outfit font-extrabold tracking-tight bg-gradient-to-r from-indigo-400 via-violet-400 to-emerald-400 bg-clip-text text-transparent">
              OriginMint AI
            </h1>
            <p className="text-[10px] text-slate-500 tracking-wider font-semibold uppercase">Multi-Agent Brand Engine</p>
          </div>
        </div>

        {/* Right Side Settings & Controls */}
        <div className="flex items-center space-x-3">
          
          {/* Demo Mode Selector Toggle */}
          <div className="hidden md:flex items-center space-x-2 bg-slate-900 border border-slate-800 rounded-lg p-1">
            <button
              onClick={() => setDemoMode(false)}
              className={`px-3 py-1 text-xs font-semibold rounded-md transition-all ${
                !demoMode 
                  ? "bg-indigo-600 text-white shadow" 
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              Backend API
            </button>
            <button
              onClick={() => setDemoMode(true)}
              className={`px-3 py-1 text-xs font-semibold rounded-md transition-all ${
                demoMode 
                  ? "bg-emerald-600 text-white shadow" 
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              Demo Mode
            </button>
          </div>

          {/* Recent Searches Dropdown */}
          <div className="relative">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex items-center space-x-1 px-3 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white transition text-sm font-medium"
            >
              <History className="h-4 w-4" />
              <span className="hidden sm:inline">Recent</span>
              {recentSearches.length > 0 && (
                <span className="ml-1 px-1.5 py-0.2 text-[10px] font-bold bg-indigo-500/20 text-indigo-400 rounded-full border border-indigo-500/30">
                  {recentSearches.length}
                </span>
              )}
            </button>

            {dropdownOpen && (
              <div className="absolute right-0 mt-2 w-64 origin-top-right rounded-xl border border-slate-800 bg-slate-900 p-2 shadow-2xl ring-1 ring-black ring-opacity-5 focus:outline-none z-50">
                <div className="px-2 py-1.5 text-xs font-semibold text-slate-500 border-b border-slate-800 mb-1 flex items-center justify-between">
                  <span>HISTORY</span>
                  <span>{recentSearches.length} Saved</span>
                </div>
                
                {recentSearches.length === 0 ? (
                  <p className="px-3 py-4 text-center text-xs text-slate-500">No brand identities found yet.</p>
                ) : (
                  <div className="max-h-60 overflow-y-auto space-y-1">
                    {recentSearches.map((item, index) => (
                      <button
                        key={index}
                        onClick={() => {
                          onSelectSearch(item);
                          setDropdownOpen(false);
                        }}
                        className="w-full text-left px-3 py-2 rounded-lg hover:bg-slate-800/80 transition flex flex-col"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-semibold text-indigo-400">{item.brandName}</span>
                          <span className="text-[10px] bg-slate-800 text-emerald-400 font-mono px-1 rounded">Score: {item.brandConsistencyScore}</span>
                        </div>
                        <span className="text-xs text-slate-400 truncate max-w-full font-light mt-0.5">"{item.idea}"</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Dark Mode Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white transition"
            aria-label="Toggle Dark Mode"
          >
            {darkMode ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
          </button>

        </div>
      </div>
    </header>
  );
}
