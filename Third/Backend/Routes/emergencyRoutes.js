const express = require('express');
const router = express.Router();
const { submitEmergencyRequest } = require('../controllers/emergencyController');

router.post('/emergency', submitEmergencyRequest);

module.exports = router;
