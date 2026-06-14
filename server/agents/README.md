# OriginMint AI Agents

This folder contains the reusable system prompts and output schemas for the OriginMint AI multi-agent brand identity workflow.

## Agents

1. `discoveryAgent.js` discovers industry, audience, pain points, mission, values, emotional drivers, goals, and market position.
2. `strategyAgent.js` transforms discovery into personality, archetype, voice, tone, positioning, differentiators, and tagline.
3. `visualIdentityAgent.js` translates strategy into brand name, palette, typography, design style, logo concept, and logo prompt.
4. `validatorAgent.js` audits consistency and produces a coherence score.
5. `orchestratorAgent.js` combines all agent outputs into the final client-ready payload.

## Usage

```js
const { agents } = require("./agents");

console.log(agents.discovery.prompt);
```

Every agent is instructed to return structured JSON only.

## Technical Architecture

The system architecture follows the flow below. For a visual diagram and details see [ARCHITECTURE.md](../ARCHITECTURE.md).

- React Frontend
- Node.js Backend API
- Agent Orchestrator
- Discovery / Strategy / Visual / Validator Agents
- OpenAI API
- Brand Kit JSON + Technical Architecture Image

See the example Brand Kit JSON at [server/brand_kit_example.json](../brand_kit_example.json).
