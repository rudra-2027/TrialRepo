# Technical Architecture

```mermaid
flowchart TD
  A[React Frontend] --> B[Node.js Backend API]
  B --> C[Agent Orchestrator]
  C --> D1[Discovery Agent]
  C --> D2[Strategy Agent]
  C --> D3[Visual Agent]
  C --> D4[Validator Agent]
  D1 --> E[OpenAI API]
  D2 --> E
  D3 --> E
  D4 --> E
  E --> F[Brand Kit JSON]
  E --> G[Technical Architecture Image]
```

Overview

- The React frontend (`client/`) calls the Node.js API (`server/index.js`).
- The backend routes requests to the Orchestrator (`server/agents/orchestratorAgent.js`).
- The Orchestrator invokes four specialist agents: Discovery, Strategy, Visual, and Validator.
- Agents communicate with the OpenAI API to generate structured outputs.
- The final result is a structured Brand Kit JSON and optionally an exported architecture image.

Exporting diagram as PNG

If you want an image of this Mermaid diagram, you can use the `mmdc` (Mermaid CLI) to export:

```bash
npx @mermaid-js/mermaid-cli -i ARCHITECTURE.md -o architecture.png
```

Files referenced

- `server/agents/` — agent implementations and prompts
- `server/brand_kit_example.json` — example Brand Kit output
