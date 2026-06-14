const discoveryAgent = require("./discoveryAgent");
const strategyAgent = require("./strategyAgent");
const visualIdentityAgent = require("./visualIdentityAgent");
const validatorAgent = require("./validatorAgent");
const orchestratorAgent = require("./orchestratorAgent");
const { globalSystemContext } = require("./shared");

const agents = {
  discovery: discoveryAgent,
  strategy: strategyAgent,
  visualIdentity: visualIdentityAgent,
  validator: validatorAgent,
  orchestrator: orchestratorAgent,
};

module.exports = {
  globalSystemContext,
  agents,
  discoveryAgent,
  strategyAgent,
  visualIdentityAgent,
  validatorAgent,
  orchestratorAgent,
};
