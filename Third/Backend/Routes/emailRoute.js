const express = require('express');
const router = express.Router();

const { generatebill } = require('../controllers/billRoute');

router.post('/generatebill', generatebill);

module.exports = router;
