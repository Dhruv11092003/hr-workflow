const { Router } = require('express');
const { getAutomations } = require('../controllers/automationController');
const { simulateWorkflow } = require('../controllers/simulationController');

const router = Router();

router.get('/automations', getAutomations);
router.post('/simulate', simulateWorkflow);

module.exports = router;
