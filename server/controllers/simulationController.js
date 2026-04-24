const { simulate } = require('../services/simulationService');

function simulateWorkflow(req, res) {
  const { nodes = [], edges = [] } = req.body || {};
  const result = simulate(nodes, edges);
  res.json(result);
}

module.exports = { simulateWorkflow };
