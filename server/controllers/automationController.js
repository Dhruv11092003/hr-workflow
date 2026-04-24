const { automations } = require('../data/automations');

function getAutomations(_req, res) {
  res.json(automations);
}

module.exports = { getAutomations };
