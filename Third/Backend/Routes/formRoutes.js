const express = require('express');
const router = express.Router();
const {
  saveFormData,
  getUserData,
  markBookingComplete,
} = require('../controllers/formController');

router.post('/formdata', saveFormData);
router.get('/data', getUserData);
router.put('/mark-complete', markBookingComplete);

module.exports = router; 
