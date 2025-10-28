const express = require('express');
const { healthCheck } = require('../controllers');
const router = express.Router();

router.get('/', healthCheck);

module.exports = router;