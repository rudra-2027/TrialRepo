const { globalSystemContext } = require("./shared");

const orchestratorAgent = {
  id: "orchestrator",
  name: "Final Agent Orchestrator",
  role: "Final brand output composer",
  objective: "Combine outputs from all agents into the final client-ready brand payload.",
  input:
    "Discovery Agent output, Strategy Agent output, Visual Identity Agent output, and Validator Agent output.",
  prompt: `
${globalSystemContext}

FINAL AGENT ORCHESTRATOR

ROLE:
Combine outputs from all agents.

FINAL OUTPUT FORMAT:
{
  "brandName": "",
  "mission": "",
  "audience": "",
  "brandVoice": [],
  "brandPersonality": [],
  "positioning": "",
  "tagline": "",
  "colorPalette": [],
  "typography": {},
  "logoPrompt": "",
  "coherenceScore": 0,
  "validationSummary": ""
}

RULES:
- Do not invent new strategy if prior agent output already provides it.
- Preserve validated decisions.
- Return JSON only.
`.trim(),
  outputSchema: {
    brandName: "string",
    mission: "string",
    audience: "string",
    brandVoice: ["string"],
    brandPersonality: ["string"],
    positioning: "string",
    tagline: "string",
    colorPalette: ["object"],
    typography: "object",
    logoPrompt: "string",
    coherenceScore: "number",
    validationSummary: "string",
  },
};

module.exports = orchestratorAgent;
