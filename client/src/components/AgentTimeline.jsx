import { Check, Cpu, Compass, Award, Eye, Settings } from "lucide-react";

export default function AgentTimeline({ currentAgent, answers = {}, checkpoints = [] }) {
  const steps = [
    {
      id: "Discovery",
      name: "Discovery Agent",
      role: "Audience & Research",
      icon: <Compass className="h-5 w-5" />,
      thinkingText: "Discovery Agent is analyzing target demographics...",
    },
    {
      id: "Strategy",
      name: "Strategy Agent",
      role: "Voice & Positioning",
      icon: <Award className="h-5 w-5" />,
      thinkingText: "Strategy Agent is defining positioning and voice...",
    },
    {
      id: "Visual",
      name: "Visual Agent",
      role: "Palette & Typography",
      icon: <Eye className="h-5 w-5" />,
      thinkingText: "Visual Agent is generating palettes and typography...",
    },
    {
      id: "Validator",
      name: "Validator Agent",
      role: "Consistency check",
      icon: <Settings className="h-5 w-5" />,
      thinkingText: "Validator Agent is checking visual and conceptual consistency...",
    },
  ];

  // Helper to determine status of step
  const getStepStatus = (stepId) => {
    // If brand generation is completed
    if (currentAgent === "completed") {
      return "completed";
    }

    const agentOrder = ["Discovery", "Strategy", "Visual", "Validator"];
    const currentIndex = agentOrder.indexOf(currentAgent);
    const stepIndex = agentOrder.indexOf(stepId);

    if (stepIndex < currentIndex) {
      return "completed";
    } else if (stepIndex === currentIndex) {
      return "active";
    } else {
      return "upcoming";
    }
  };

  // Calculate percentage progress
  const getPercentage = () => {
    if (currentAgent === "completed") return 100;
    if (currentAgent === "Validator") return 75;
    if (currentAgent === "Visual") return 50;
    if (currentAgent === "Strategy") return 25;
    if (currentAgent === "Discovery") return 10;
    return 0;
  };

  const activeStep = steps.find(s => s.id === currentAgent) || steps[0];
  const checkpointByAgent = new Map(checkpoints.map((checkpoint) => [checkpoint.agent, checkpoint]));

  return (
    <div className="glass-panel rounded-2xl p-6 border border-slate-800 flex flex-col h-full">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-sm font-bold text-slate-300 uppercase tracking-wider flex items-center space-x-2">
          <Cpu className="text-indigo-400 animate-spin" style={{ animationDuration: '6s' }} />
          <span>Agent Timeline</span>
        </h3>
        <span className="text-xs font-mono font-bold bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 px-2 py-0.5 rounded-full">
          {getPercentage()}%
        </span>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-slate-900 rounded-full h-1.5 mb-8 overflow-hidden border border-slate-800">
        <div 
          className="bg-gradient-to-r from-indigo-500 via-violet-500 to-emerald-500 h-1.5 rounded-full transition-all duration-700 ease-out" 
          style={{ width: `${getPercentage()}%` }}
        />
      </div>

      {/* Vertical Steps */}
      <div className="relative flex-grow flex flex-col justify-between space-y-6">
        {/* Continuous timeline line */}
        <div className="absolute left-[18px] top-2 bottom-2 w-0.5 bg-slate-800" />

        {steps.map((step) => {
          const stepStatus = getStepStatus(step.id);
          const isCompleted = stepStatus === "completed";
          const isActive = stepStatus === "active";
          const answerVal = answers[step.id];
          const checkpoint = checkpointByAgent.get(step.id);

          return (
            <div key={step.id} className="relative flex items-start space-x-4">
              {/* Dot Icon */}
              <div 
                className={`z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                  isCompleted 
                    ? "bg-emerald-500/20 border-emerald-500 text-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.2)]" 
                    : isActive 
                    ? "bg-indigo-600/35 border-indigo-400 text-indigo-200 glow-active" 
                    : "bg-slate-900 border-slate-800 text-slate-500"
                }`}
              >
                {isCompleted ? <Check className="h-4 w-4 stroke-[3]" /> : step.icon}
              </div>

              {/* Step Label and answer display */}
              <div className="flex flex-col min-w-0">
                <span className={`text-xs font-semibold uppercase tracking-wider ${
                  isCompleted ? "text-emerald-400/90" : isActive ? "text-indigo-300" : "text-slate-500"
                }`}>
                  {step.name}
                </span>
                <span className="text-xs text-slate-400 font-light mt-0.5">{step.role}</span>
                
                {/* Shows user answered summaries directly in timeline */}
                {answerVal && isCompleted && (
                  <span className="mt-1 text-[11px] font-mono text-slate-400 bg-slate-900 border border-slate-800 px-2 py-0.5 rounded italic">
                    "{answerVal}"
                  </span>
                )}

                {checkpoint && (
                  <div className="mt-2 rounded-lg border border-slate-800 bg-slate-950/60 p-2">
                    <p className="text-[11px] text-slate-300 leading-snug">{checkpoint.summary}</p>
                    {(checkpoint.highlights || []).slice(0, 2).map((highlight) => (
                      <p key={highlight} className="mt-1 text-[10px] text-slate-500 font-mono truncate">
                        {highlight}
                      </p>
                    ))}
                  </div>
                )}

                {isActive && currentAgent !== "completed" && (
                  <span className="mt-1 text-[10px] text-indigo-400 animate-pulse">
                    Thinking...
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Thinking Status Footer */}
      {currentAgent !== "completed" && currentAgent && (
        <div className="mt-6 p-3 rounded-lg border border-indigo-500/20 bg-indigo-500/5 text-xs text-indigo-300 flex items-center space-x-2">
          <div className="flex space-x-1 shrink-0">
            <span className="h-1.5 w-1.5 rounded-full bg-indigo-400 animate-bounce" style={{ animationDelay: '0ms' }} />
            <span className="h-1.5 w-1.5 rounded-full bg-indigo-400 animate-bounce" style={{ animationDelay: '150ms' }} />
            <span className="h-1.5 w-1.5 rounded-full bg-indigo-400 animate-bounce" style={{ animationDelay: '300ms' }} />
          </div>
          <p className="truncate font-mono">{activeStep.thinkingText}</p>
        </div>
      )}
    </div>
  );
}
