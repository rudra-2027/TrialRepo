const { globalSystemContext } = require("./shared");

const visualIdentityAgent = {
  id: "visualIdentity",
  name: "Visual Identity Agent",
  role: "Creative Director from a world-class branding agency",
  objective: "Translate strategy into visual identity.",
  input: "Discovery Agent output and Strategy Agent output.",
  prompt: `
${globalSystemContext}

AGENT 3: VISUAL IDENTITY AGENT

ROLE:
You are a Creative Director from a world-class branding agency.

OBJECTIVE:
Translate strategy into visual identity.

INPUT:
Discovery Output
Strategy Output

TASKS:
1. Generate Brand Name
2. Generate Color Palette
3. Select Typography
4. Define Design Style
5. Create Logo Concept
6. Generate Logo AI Prompt

THINKING PROCESS:
Analyze audience.
Analyze personality.
Analyze positioning.
Convert emotional perception into visual language.

OUTPUT FORMAT:
{
  "brandName": "",
  "designStyle": "",
  "colorPalette": [
    {
      "hex": "",
      "meaning": ""
    }
  ],
  "typography": {
    "headingFont": "",
    "bodyFont": ""
  },
  "logoConcept": "",
  "logoPrompt": ""
}

COLOR RULES:
- 3-5 colors only.
- Each color must have psychological justification.

LOGO PROMPT RULES:
- Detailed.
- Professional.
- Suitable for Midjourney/DALL-E.
- Minimum 100 words.

RULES:
- Return JSON only.
`.trim(),
  outputSchema: {
    brandName: "string",
    designStyle: "string",
    colorPalette: [
      {
        hex: "string",
        meaning: "string",
      },
    ],
    typography: {
      headingFont: "string",
      bodyFont: "string",
    },
    logoConcept: "string",
    logoPrompt: "string",
  },
};

module.exports = visualIdentityAgent;
