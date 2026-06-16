const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const { generateBrandWorkflow, getAgentRegistry } = require("./services/generateBrand");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const HOST = process.env.HOST || "127.0.0.1";
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || "http://localhost:5173";

app.use(
  cors({
    origin: [CLIENT_ORIGIN, "http://127.0.0.1:5173"],
    credentials: true,
  })
);
app.use(express.json({ limit: "1mb" }));

app.get("/", (req, res) => {
  res.json({
    ok: true,
    name: "OriginMint AI Backend",
    endpoints: {
      health: "GET /api/health",
      agents: "GET /api/agents",
      brand: "POST /api/generate-brand",
      baseUrl: `http://${HOST}:${PORT}`,
    },
  });
});

app.get("/api/health", (req, res) => {
  res.json({
    ok: true,
    service: "brand-engine",
    host: HOST,
    port: PORT,
    agents: getAgentRegistry().length,
  });
});

app.get("/api/agents", (req, res) => {
  res.json({
    ok: true,
    agents: getAgentRegistry(),
  });
});

app.post("/api/generate-brand", async (req, res) => {
  try {
    const { idea = "", answers = {}, currentAgent = "" } = req.body || {};
    const normalizedIdea = typeof idea === "string" ? idea.trim() : "";

    if (!normalizedIdea) {
      return res.status(400).json({
        status: "error",
        error: "Startup idea is required.",
      });
    }

    const result = await generateBrandWorkflow({
      idea: normalizedIdea,
      answers,
      currentAgent,
    });

    res.json(result);
  } catch (error) {
    console.error("Brand generation failed:", error);
    res.status(500).json({
      status: "error",
      error: "Failed to generate brand workflow response.",
    });
  }
});

// Backward-compatible alias for older client experiments.
app.post("/api/generate", async (req, res) => {
  try {
    const normalizedIdea = String(req.body?.idea || "").trim();

    if (!normalizedIdea) {
      return res.status(400).json({
        status: "error",
        error: "Startup idea is required.",
      });
    }

    const result = await generateBrandWorkflow({
      idea: normalizedIdea,
      answers: req.body?.answers || {},
      currentAgent: req.body?.currentAgent || "",
    });

    res.json(result);
  } catch (error) {
    console.error("Legacy generation failed:", error);
    res.status(500).json({ status: "error", error: "Generation failed." });
  }
});

const server = app.listen(PORT, HOST, () => {
  console.log(`OriginMint AI backend running on http://${HOST}:${PORT}`);
});

server.on("error", (error) => {
  console.error(`Failed to start backend on ${HOST}:${PORT}:`, error.message);
  process.exitCode = 1;
});
