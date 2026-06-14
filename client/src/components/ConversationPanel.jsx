import React, { useState, useEffect, useRef } from "react";
import { Send, User, ArrowLeft } from "lucide-react";

export default function ConversationPanel({
  agentHistory = [],
  currentAgent,
  question,
  onSendAnswer,
  onResetStep,
  loading,
}) {
  const [inputValue, setInputValue] = useState("");
  const chatEndRef = useRef(null);

  // Auto-scroll to bottom of chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [agentHistory, question, loading]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!inputValue.trim() || loading) return;
    onSendAnswer(inputValue.trim());
    setInputValue("");
  };

  // Get avatar label/icon based on agent name
  const getAgentInfo = (agentName) => {
    switch (agentName) {
      case "Discovery":
        return { label: "D", color: "from-cyan-500 to-blue-500", name: "Discovery Agent" };
      case "Strategy":
        return { label: "S", color: "from-indigo-500 to-violet-500", name: "Strategy Agent" };
      case "Visual":
        return { label: "V", color: "from-pink-500 to-rose-500", name: "Visual Agent" };
      case "Validator":
        return { label: "OK", color: "from-emerald-500 to-teal-500", name: "Validator Agent" };
      default:
        return { label: "AI", color: "from-slate-500 to-slate-600", name: "AI Orchestrator" };
    }
  };

  return (
    <div className="glass-panel rounded-2xl border border-slate-800 flex flex-col h-[500px] shadow-xl overflow-hidden">
      {/* Panel Header */}
      <div className="bg-slate-900/80 px-4 py-3 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-xs font-bold text-slate-300 tracking-wide uppercase">Agent Interaction Panel</span>
        </div>
        
        {/* Step back button */}
        {agentHistory.length > 1 && currentAgent !== "completed" && (
          <button
            onClick={onResetStep}
            className="flex items-center space-x-1 text-[11px] font-semibold text-slate-400 hover:text-indigo-400 transition"
            title="Edit previous answer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Go Back / Edit</span>
          </button>
        )}
      </div>

      {/* Chat Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {agentHistory.map((msg, index) => {
          const isUser = msg.role === "user";
          const agentInfo = !isUser ? getAgentInfo(msg.agent) : null;

          return (
            <div
              key={index}
              className={`flex items-start gap-3 max-w-[85%] ${
                isUser ? "ml-auto flex-row-reverse" : "mr-auto"
              }`}
            >
              {/* Avatar */}
              <div
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-sm shadow-md ${
                  isUser 
                    ? "bg-slate-800 text-indigo-400 border border-slate-700" 
                    : `bg-gradient-to-br ${agentInfo.color} text-white`
                }`}
              >
                {isUser ? <User className="h-4 w-4" /> : agentInfo.label}
              </div>

              {/* Message Content */}
              <div className="flex flex-col">
                <span className={`text-[10px] font-semibold text-slate-500 mb-0.5 ${isUser ? "text-right" : "text-left"}`}>
                  {isUser ? "You" : agentInfo.name}
                </span>
                <div
                  className={`rounded-xl px-3.5 py-2 text-sm shadow-sm leading-relaxed ${
                    isUser
                      ? "bg-indigo-600/90 text-white rounded-tr-none"
                      : "bg-slate-800/90 text-slate-100 rounded-tl-none border border-slate-700/50"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            </div>
          );
        })}

        {/* Current Agent Question Loading / Typing Animation */}
        {loading && currentAgent !== "completed" && (
          <div className="flex items-start gap-3 max-w-[85%] mr-auto">
            <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-sm bg-gradient-to-br ${getAgentInfo(currentAgent).color} text-white`}>
              {getAgentInfo(currentAgent).label}
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] font-semibold text-slate-500 mb-0.5">
                {getAgentInfo(currentAgent).name}
              </span>
              <div className="bg-slate-800/90 rounded-xl rounded-tl-none px-4 py-2.5 text-slate-400 border border-slate-700/50 flex items-center space-x-2">
                <div className="flex space-x-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-indigo-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="h-1.5 w-1.5 rounded-full bg-indigo-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="h-1.5 w-1.5 rounded-full bg-indigo-400 animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
                <span className="text-xs font-mono italic">thinking...</span>
              </div>
            </div>
          </div>
        )}

        {/* Anchor for scrolling */}
        <div ref={chatEndRef} />
      </div>

      {/* Input Action Form */}
      <div className="border-t border-slate-800 bg-slate-900/60 p-3">
        {currentAgent === "completed" ? (
          <div className="text-center py-2 text-xs text-slate-500 font-mono flex items-center justify-center space-x-1">
            <span className="text-emerald-500 font-bold">OK</span>
            <span>Branding cycle completed successfully. Report generated.</span>
          </div>
        ) : question && !loading ? (
          <form onSubmit={handleSubmit} className="flex gap-2 items-center">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder={`Answer ${getAgentInfo(currentAgent).name}...`}
              className="flex-1 rounded-lg border border-slate-700 bg-slate-950 p-2.5 text-xs text-slate-100 placeholder-slate-500 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              required
            />
            <button
              type="submit"
              disabled={!inputValue.trim() || loading}
              className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-50 transition shrink-0 shadow-lg shadow-indigo-600/20"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        ) : (
          <div className="text-center py-2 text-xs text-slate-500 font-mono">
            Waiting for startup idea definition...
          </div>
        )}
      </div>
    </div>
  );
}
