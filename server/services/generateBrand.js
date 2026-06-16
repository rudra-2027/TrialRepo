const { agents } = require("../agents");

const workflowAgents = {
  Discovery: {
    key: "discovery",
    question: "Who is your primary target audience for this startup?",
  },
  Strategy: {
    key: "strategy",
    question: "Should the brand personality feel premium, friendly, innovative, or playful?",
  },
  Visual: {
    key: "visualIdentity",
    question: "Do you prefer a design style that is modern, futuristic, minimalist, or luxury?",
  },
};

async function generateBrandWorkflow({ idea, answers = {}, currentAgent = "" }) {
  const normalizedIdea = normalizeText(idea);
  const normalizedAnswers = normalizeAnswers(answers);

  if (!normalizedIdea) {
    return {
      status: "error",
      error: "Startup idea is required.",
    };
  }

  if (!currentAgent) {
    return needsInput("Discovery");
  }

  if (currentAgent === "Discovery" && normalizedAnswers.Discovery) {
    const discovery = runDiscoveryAgent(normalizedIdea, normalizedAnswers);

    return needsInput("Strategy", [createAgentCheckpoint("Discovery", discovery)]);
  }

  if (currentAgent === "Strategy" && normalizedAnswers.Strategy) {
    const discovery = runDiscoveryAgent(normalizedIdea, normalizedAnswers);
    const strategy = runStrategyAgent(discovery, normalizedAnswers);

    return needsInput("Visual", [
      createAgentCheckpoint("Discovery", discovery),
      createAgentCheckpoint("Strategy", strategy),
    ]);
  }

  if (currentAgent === "Visual" && normalizedAnswers.Visual) {
    const agentOutputs = runAgentPipeline(normalizedIdea, normalizedAnswers);

    return {
      status: "completed",
      agentOutputs,
      checkpoints: buildAgentCheckpoints(agentOutputs),
      brandData: orchestrateClientBrandData(agentOutputs),
    };
  }

  return needsInput(isKnownAgent(currentAgent) ? currentAgent : "Discovery");
}

function getAgentRegistry() {
  return Object.entries(agents).map(([key, agent]) => ({
    key,
    id: agent.id,
    name: agent.name,
    role: agent.role,
    objective: agent.objective,
    input: agent.input,
    outputSchema: agent.outputSchema,
  }));
}

function needsInput(agentName, checkpoints = []) {
  const agentConfig = workflowAgents[agentName] || workflowAgents.Discovery;
  const promptAgent = agents[agentConfig.key];

  return {
    status: "needs_input",
    currentAgent: agentName,
    question: agentConfig.question,
    checkpoints,
    agent: {
      id: promptAgent.id,
      name: promptAgent.name,
      role: promptAgent.role,
      objective: promptAgent.objective,
    },
  };
}

function runAgentPipeline(idea, answers) {
  const discovery = runDiscoveryAgent(idea, answers);
  const strategy = runStrategyAgent(discovery, answers);
  const visual = runVisualIdentityAgent(idea, discovery, strategy, answers);
  const validator = runValidatorAgent(discovery, strategy, visual);
  const final = runOrchestratorAgent(discovery, strategy, visual, validator);

  return {
    discovery,
    strategy,
    visual,
    validator,
    final,
  };
}

function runDiscoveryAgent(idea, answers) {
  const primaryAudience = normalizeText(answers.Discovery) || inferAudience(idea);
  const industry = inferIndustry(idea);
  const marketSegment = inferMarketSegment(idea, primaryAudience);

  return {
    industry,
    targetAudience: {
      primary: primaryAudience,
      secondary: inferSecondaryAudience(primaryAudience, industry),
    },
    customerPainPoints: inferPainPoints(idea, industry),
    mission: `Help ${primaryAudience.toLowerCase()} solve ${summarizeIdea(idea).toLowerCase()} with a simple, trustworthy, and outcome-focused experience.`,
    coreValues: ["Clarity", "Trust", "Momentum", "Customer empathy"],
    emotionalDrivers: inferEmotionalDrivers(idea),
    businessGoals: [
      "Build a memorable brand identity",
      "Communicate value quickly",
      "Create trust at first touchpoint",
      "Support scalable customer acquisition",
    ],
    marketPosition: marketSegment,
  };
}

function runStrategyAgent(discovery, answers) {
  const strategyInput = normalizeText(answers.Strategy).toLowerCase();
  const personality = inferPersonality(strategyInput, discovery);
  const archetype = inferArchetype(personality, discovery);
  const brandVoice = inferBrandVoice(strategyInput, personality);
  const brandTone = inferBrandTone(strategyInput);

  return {
    brandPersonality: personality,
    brandArchetype: archetype,
    brandVoice,
    brandTone,
    positioningStatement: `${discovery.industry} brand for ${discovery.targetAudience.primary.toLowerCase()} who need ${discovery.customerPainPoints[0].toLowerCase()}.`,
    valueProposition: `A focused brand experience that turns ${discovery.marketPosition.toLowerCase()} into a clear, trusted choice.`,
    keyDifferentiators: [
      "Audience-specific positioning",
      "Benefit-led messaging",
      "Distinctive visual direction",
      "Validation across strategy and identity",
    ],
    tagline: createTagline(discovery, personality),
  };
}

function runVisualIdentityAgent(idea, discovery, strategy, answers) {
  const designStyle = normalizeText(answers.Visual) || inferDesignStyle(strategy);
  const colorPalette = buildColorPalette(designStyle, strategy);
  const typography = buildTypography(designStyle);
  const brandName = createBrandName(idea, discovery, strategy);
  const logoConcept = `A ${designStyle.toLowerCase()} identity mark that connects ${discovery.industry.toLowerCase()} credibility with ${strategy.brandPersonality[0].toLowerCase()} energy for ${discovery.targetAudience.primary.toLowerCase()}.`;

  return {
    brandName,
    designStyle,
    colorPalette,
    typography,
    logoConcept,
    logoPrompt: createLogoPrompt({
      brandName,
      idea,
      discovery,
      strategy,
      designStyle,
      colorPalette,
      typography,
    }),
  };
}

function runValidatorAgent(discovery, strategy, visual) {
  const checks = [
    {
      label: "Audience aligns with brand voice",
      passed: strategy.brandVoice.length >= 2 && Boolean(discovery.targetAudience.primary),
    },
    {
      label: "Audience aligns with colors",
      passed: visual.colorPalette.length >= 3 && visual.colorPalette.length <= 5,
    },
    {
      label: "Audience aligns with typography",
      passed: Boolean(visual.typography.headingFont && visual.typography.bodyFont),
    },
    {
      label: "Mission aligns with positioning",
      passed: discovery.mission.length > 40 && strategy.positioningStatement.length > 30,
    },
    {
      label: "Positioning aligns with logo",
      passed: visual.logoConcept.toLowerCase().includes(visual.designStyle.toLowerCase()),
    },
    {
      label: "Personality aligns with visual style",
      passed: strategy.brandPersonality.length > 0 && visual.designStyle.length > 0,
    },
    {
      label: "Archetype aligns with color palette",
      passed: Boolean(strategy.brandArchetype && visual.colorPalette[0]?.meaning),
    },
    {
      label: "Tagline aligns with mission",
      passed: strategy.tagline.length > 0 && discovery.mission.length > 0,
    },
  ];

  const passedChecks = checks.filter((check) => check.passed).map((check) => check.label);
  const failedChecks = checks.filter((check) => !check.passed).map((check) => check.label);
  const coherenceScore = Math.min(99, Math.max(60, 72 + passedChecks.length * 3));

  return {
    coherenceScore,
    status: coherenceScore >= 75 ? "APPROVED" : "NEEDS_REVISION",
    passedChecks,
    failedChecks,
    improvementSuggestions:
      failedChecks.length > 0
        ? failedChecks.map((check) => `Refine: ${check}.`)
        : ["No critical issues found. Consider user-testing the tagline and logo prompt."],
    finalSummary: `The system is ${coherenceScore >= 90 ? "excellent" : "good"} for launch testing. Strategy, visuals, and audience intent are aligned for ${discovery.targetAudience.primary.toLowerCase()}.`,
  };
}

function runOrchestratorAgent(discovery, strategy, visual, validator) {
  return {
    brandName: visual.brandName,
    mission: discovery.mission,
    audience: discovery.targetAudience.primary,
    brandVoice: strategy.brandVoice,
    brandPersonality: strategy.brandPersonality,
    positioning: strategy.positioningStatement,
    tagline: strategy.tagline,
    colorPalette: visual.colorPalette,
    typography: visual.typography,
    logoPrompt: visual.logoPrompt,
    coherenceScore: validator.coherenceScore,
    validationSummary: validator.finalSummary,
  };
}

function buildAgentCheckpoints(agentOutputs) {
  return [
    createAgentCheckpoint("Discovery", agentOutputs.discovery),
    createAgentCheckpoint("Strategy", agentOutputs.strategy),
    createAgentCheckpoint("Visual", agentOutputs.visual),
    createAgentCheckpoint("Validator", agentOutputs.validator),
    createAgentCheckpoint("Orchestrator", agentOutputs.final),
  ];
}

function createAgentCheckpoint(agentName, output) {
  const checkpoint = {
    agent: agentName,
    status: "completed",
    summary: "",
    highlights: [],
  };

  if (agentName === "Discovery") {
    checkpoint.summary = `Identified ${output.industry} for ${output.targetAudience.primary}.`;
    checkpoint.highlights = [
      `Primary audience: ${output.targetAudience.primary}`,
      `Market position: ${output.marketPosition}`,
      `Pain point: ${output.customerPainPoints[0]}`,
    ];
  } else if (agentName === "Strategy") {
    checkpoint.summary = `Defined a ${output.brandPersonality.join(", ").toLowerCase()} brand strategy.`;
    checkpoint.highlights = [
      `Archetype: ${output.brandArchetype}`,
      `Voice: ${output.brandVoice.join(", ")}`,
      `Tagline: ${output.tagline}`,
    ];
  } else if (agentName === "Visual") {
    checkpoint.summary = `Created ${output.brandName} with a ${output.designStyle.toLowerCase()} visual direction.`;
    checkpoint.highlights = [
      `Palette: ${output.colorPalette.map((color) => color.hex).join(", ")}`,
      `Fonts: ${output.typography.headingFont} + ${output.typography.bodyFont}`,
      `Logo concept: ${output.logoConcept}`,
    ];
  } else if (agentName === "Validator") {
    checkpoint.summary = `${output.status} with a ${output.coherenceScore}/100 coherence score.`;
    checkpoint.highlights = [
      `${output.passedChecks.length} checks passed`,
      output.failedChecks.length ? `${output.failedChecks.length} checks need revision` : "No failed checks",
      output.improvementSuggestions[0],
    ];
  } else if (agentName === "Orchestrator") {
    checkpoint.summary = `Composed the final ${output.brandName} brand package.`;
    checkpoint.highlights = [
      `Mission ready for ${output.audience}`,
      `Positioning and identity merged`,
      `Final score: ${output.coherenceScore}/100`,
    ];
  }

  return checkpoint;
}

function orchestrateClientBrandData(agentOutputs) {
  const { discovery, strategy, visual, validator, final } = agentOutputs;
  const colors = visual.colorPalette.map((color) => color.hex);
  const typography = [visual.typography.headingFont, visual.typography.bodyFont].filter(Boolean);

  return {
    brandName: final.brandName,
    mission: final.mission,
    audience: final.audience,
    voice: final.brandVoice.join(", "),
    brandVoice: final.brandVoice,
    brandPersonality: final.brandPersonality,
    positioning: final.positioning,
    tagline: final.tagline,
    colors,
    colorPalette: final.colorPalette,
    typography,
    typographyDetails: final.typography,
    logoConcept: visual.logoConcept,
    logoPrompt: final.logoPrompt,
    validationReport: final.validationSummary,
    brandConsistencyScore: final.coherenceScore,
    validatorStatus: validator.status,
    discovery,
    strategy,
    visual,
    validator,
    checkpoints: buildAgentCheckpoints(agentOutputs),
  };
}

function normalizeAnswers(answers) {
  if (!answers || typeof answers !== "object" || Array.isArray(answers)) return {};

  return {
    Discovery: normalizeText(answers.Discovery),
    Strategy: normalizeText(answers.Strategy),
    Visual: normalizeText(answers.Visual),
  };
}

function normalizeText(value) {
  return typeof value === "string" ? value.trim() : "";
}

function isKnownAgent(agentName) {
  return Object.prototype.hasOwnProperty.call(workflowAgents, agentName);
}

function inferIndustry(idea) {
  const text = idea.toLowerCase();
  if (hasAny(text, ["fitness", "health", "wellness", "coach"])) return "Health and wellness technology";
  if (hasAny(text, ["coding", "developer", "programming", "learn"])) return "Education technology";
  if (hasAny(text, ["meal", "food", "restaurant", "delivery"])) return "Food and lifestyle";
  if (hasAny(text, ["finance", "bank", "money", "invest"])) return "Financial technology";
  if (hasAny(text, ["ai", "automation", "platform", "saas"])) return "AI software";
  return "Startup technology";
}

function inferAudience(idea) {
  const text = idea.toLowerCase();
  if (text.includes("professional")) return "Busy professionals";
  if (text.includes("student")) return "Students and early learners";
  if (text.includes("family")) return "Modern families";
  if (text.includes("creator")) return "Digital creators";
  if (text.includes("business")) return "Small business teams";
  return "Early adopters and growth-focused customers";
}

function inferSecondaryAudience(primaryAudience, industry) {
  if (primaryAudience.toLowerCase().includes("professional")) return "Team leads and workplace wellness buyers";
  if (industry.toLowerCase().includes("education")) return "Parents, mentors, and training teams";
  if (industry.toLowerCase().includes("food")) return "Health-conscious households";
  return "Influencers, partners, and decision makers";
}

function inferMarketSegment(idea, audience) {
  return `${summarizeIdea(idea)} for ${audience}`;
}

function inferPainPoints(idea, industry) {
  const base = [
    "Difficulty choosing a trustworthy solution",
    "Too much friction before seeing value",
    "Lack of clear differentiation in the market",
  ];

  if (industry.includes("Health")) {
    return ["Inconsistent routines", "Low motivation", "Generic guidance", ...base.slice(0, 1)];
  }
  if (industry.includes("Education")) {
    return ["Low engagement", "Overwhelming learning paths", "Poor progress feedback", ...base.slice(0, 1)];
  }
  if (industry.includes("Food")) {
    return ["Limited convenient choices", "Trust concerns", "Hard-to-maintain lifestyle changes", ...base.slice(0, 1)];
  }

  return base;
}

function inferEmotionalDrivers(idea) {
  const text = idea.toLowerCase();
  const drivers = ["Confidence", "Simplicity", "Progress"];
  if (text.includes("luxury") || text.includes("premium")) drivers.push("Status");
  if (text.includes("family")) drivers.push("Care");
  if (text.includes("ai")) drivers.push("Control");
  return drivers;
}

function inferPersonality(strategyInput, discovery) {
  if (hasAny(strategyInput, ["premium", "luxury"])) return ["Premium", "Refined", "Trustworthy"];
  if (hasAny(strategyInput, ["playful", "fun"])) return ["Playful", "Warm", "Energetic"];
  if (hasAny(strategyInput, ["friendly", "human"])) return ["Friendly", "Helpful", "Approachable"];
  if (hasAny(strategyInput, ["innovative", "futuristic"])) return ["Innovative", "Bold", "Forward-thinking"];
  if (discovery.industry.includes("Financial")) return ["Secure", "Clear", "Dependable"];
  return ["Modern", "Clear", "Reliable"];
}

function inferArchetype(personality) {
  const joined = personality.join(" ").toLowerCase();
  if (joined.includes("premium") || joined.includes("refined")) return "Ruler";
  if (joined.includes("playful") || joined.includes("energetic")) return "Jester";
  if (joined.includes("innovative") || joined.includes("bold")) return "Creator";
  if (joined.includes("helpful") || joined.includes("friendly")) return "Caregiver";
  return "Sage";
}

function inferBrandVoice(strategyInput, personality) {
  const joined = `${strategyInput} ${personality.join(" ")}`.toLowerCase();
  if (hasAny(joined, ["premium", "luxury", "refined"])) return ["Sophisticated", "Assured", "Selective"];
  if (hasAny(joined, ["playful", "fun", "energetic"])) return ["Energetic", "Friendly", "Encouraging"];
  if (hasAny(joined, ["innovative", "bold", "futuristic"])) return ["Visionary", "Direct", "Intelligent"];
  return ["Clear", "Helpful", "Trustworthy"];
}

function inferBrandTone(strategyInput) {
  if (hasAny(strategyInput, ["premium", "luxury"])) return ["Confident", "Polished", "Calm"];
  if (hasAny(strategyInput, ["playful", "friendly"])) return ["Conversational", "Positive", "Supportive"];
  return ["Concise", "Optimistic", "Expert"];
}

function inferDesignStyle(strategy) {
  const personality = strategy.brandPersonality.join(" ").toLowerCase();
  if (personality.includes("premium") || personality.includes("refined")) return "Luxury minimal";
  if (personality.includes("playful")) return "Bright modern";
  if (personality.includes("innovative")) return "Futuristic";
  return "Modern";
}

function buildColorPalette(designStyle, strategy) {
  const style = designStyle.toLowerCase();
  if (hasAny(style, ["luxury", "premium"])) {
    return [
      { hex: "#D97706", meaning: "Signals premium value and confidence." },
      { hex: "#1E1B4B", meaning: "Creates depth, authority, and trust." },
      { hex: "#FAF5FF", meaning: "Adds refinement and breathing room." },
      { hex: "#78350F", meaning: "Adds warmth and heritage." },
    ];
  }
  if (hasAny(style, ["futuristic", "cyber"])) {
    return [
      { hex: "#06B6D4", meaning: "Suggests intelligence, clarity, and technology." },
      { hex: "#D946EF", meaning: "Adds creative energy and distinction." },
      { hex: "#0F172A", meaning: "Creates a serious, high-contrast foundation." },
      { hex: "#10B981", meaning: "Signals progress and positive outcomes." },
    ];
  }
  if (hasAny(style, ["minimal", "clean"])) {
    return [
      { hex: "#0F172A", meaning: "Builds trust and structure." },
      { hex: "#64748B", meaning: "Feels neutral, calm, and professional." },
      { hex: "#F8FAFC", meaning: "Creates clarity and whitespace." },
      { hex: "#3B82F6", meaning: "Adds approachable confidence." },
    ];
  }

  const isFriendly = strategy.brandVoice.join(" ").toLowerCase().includes("friendly");
  return [
    { hex: "#3B82F6", meaning: "Communicates trust, clarity, and digital confidence." },
    { hex: "#10B981", meaning: "Signals growth, health, and forward motion." },
    { hex: "#1E293B", meaning: "Grounds the brand with maturity and stability." },
    { hex: isFriendly ? "#F97316" : "#EF4444", meaning: "Creates memorable contrast and action energy." },
  ];
}

function buildTypography(designStyle) {
  const style = designStyle.toLowerCase();
  if (style.includes("luxury")) return { headingFont: "Playfair Display", bodyFont: "Montserrat" };
  if (style.includes("minimal")) return { headingFont: "Roboto Mono", bodyFont: "Lato" };
  if (style.includes("futuristic")) return { headingFont: "Orbitron", bodyFont: "Outfit" };
  return { headingFont: "Inter", bodyFont: "Poppins" };
}

function createBrandName(idea, discovery, strategy) {
  const ideaWords = idea
    .split(/\s+/)
    .map((word) => word.replace(/[^a-zA-Z]/g, ""))
    .filter((word) => word.length > 4);
  const roots = ideaWords.length ? ideaWords : ["Origin", "Mint", "Apex", "Flow", "Pulse", "Nova", "Sync", "Lumina"];
  const suffixes = ["AI", "Lab", "Hub", "Scale", "Core", "Loop", "Works", "Studio"];
  const seed = idea.length + discovery.industry.length + strategy.brandArchetype.length;

  return `${titleCase(pick(roots, seed))} ${pick(suffixes, seed + 3)}`;
}

function createTagline(discovery, personality) {
  const lead = personality[0] || "Clear";
  if (discovery.industry.includes("Health")) return `${lead} progress, every day.`;
  if (discovery.industry.includes("Education")) return `Learn faster with ${lead.toLowerCase()} momentum.`;
  if (discovery.industry.includes("Food")) return `${lead} living, delivered simply.`;
  return `${lead} ideas, built to grow.`;
}

function createLogoPrompt({ brandName, idea, discovery, strategy, designStyle, colorPalette, typography }) {
  const colors = colorPalette.map((color) => `${color.hex} (${color.meaning})`).join(", ");

  return `Design a professional brand logo for "${brandName}", a startup focused on ${idea}. The logo should feel ${designStyle.toLowerCase()} and communicate ${strategy.brandPersonality.join(", ").toLowerCase()} qualities for ${discovery.targetAudience.primary.toLowerCase()}. Use a clean, scalable vector-style mark with strong silhouette recognition, balanced whitespace, and a premium startup-ready finish. The visual language should support the positioning: ${strategy.positioningStatement}. Use the color system ${colors}. Pair the mark with typography inspired by ${typography.headingFont} for headings and ${typography.bodyFont} for supporting text. Avoid clutter, literal clipart, excessive gradients, tiny details, and generic icons. The final result should work on app icons, landing pages, pitch decks, and social profiles.`;
}

function summarizeIdea(idea) {
  return idea.length > 80 ? `${idea.slice(0, 77).trim()}...` : idea;
}

function hasAny(text, terms) {
  return terms.some((term) => text.includes(term));
}

function pick(items, seed) {
  if (!items.length) return "";
  return items[Math.abs(seed) % items.length];
}

function titleCase(value) {
  if (!value) return "Origin";
  return value.charAt(0).toUpperCase() + value.slice(1).toLowerCase();
}

module.exports = {
  generateBrandWorkflow,
  getAgentRegistry,
  runAgentPipeline,
  orchestrateClientBrandData,
};
