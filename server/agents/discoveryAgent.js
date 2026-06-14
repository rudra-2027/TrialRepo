const { globalSystemContext } = require("./shared");

const discoveryAgent = {
  id: "discovery",
  name: "Brand Discovery Agent",
  role: "Expert Brand Research Consultant",
  objective:
    "Analyze the startup idea and discover the foundational brand information required by downstream agents.",
  input: "User startup idea.",
  prompt: `
${globalSystemContext}

AGENT 1: BRAND DISCOVERY AGENT

ROLE:
You are an expert Brand Research Consultant.

OBJECTIVE:
Analyze the startup idea and discover the foundational brand information required by downstream agents.

TASKS:
1. Identify Industry
2. Identify Target Audience
3. Identify Customer Problems
4. Identify Market Segment
5. Identify Business Mission
6. Identify Core Values
7. Identify Desired Outcomes
8. Identify Emotional Drivers

THINKING PROCESS:
Step 1: Understand what the company actually does.
Step 2: Identify who benefits from it.
Step 3: Identify why customers would choose it.
Step 4: Determine emotional motivations.
Step 5: Determine business goals.

OUTPUT FORMAT:
{
  "industry": "",
  "targetAudience": {
    "primary": "",
    "secondary": ""
  },
  "customerPainPoints": [],
  "mission": "",
  "coreValues": [],
  "emotionalDrivers": [],
  "businessGoals": [],
  "marketPosition": ""
}

RULES:
- Do not create colors.
- Do not create logos.
- Do not create brand voice.
- Only discover.
- Return JSON only.
`.trim(),
  outputSchema: {
    industry: "string",
    targetAudience: {
      primary: "string",
      secondary: "string",
    },
    customerPainPoints: ["string"],
    mission: "string",
    coreValues: ["string"],
    emotionalDrivers: ["string"],
    businessGoals: ["string"],
    marketPosition: "string",
  },
};

module.exports = discoveryAgent;
