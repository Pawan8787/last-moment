const express = require('express');
const router = express.Router();
const { getDashboard, getAnalytics } = require('../controllers/dashboardController');
const auth = require('../middleware/auth');

router.get('/', auth, getDashboard);
router.get('/analytics', auth, getAnalytics);

module.exports = router;
