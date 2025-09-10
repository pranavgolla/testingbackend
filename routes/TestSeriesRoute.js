const express = require('express');
const router = express.Router();
const testSeriesController = require('../controllers/TestSeriesController');

router.post('/test-series', testSeriesController.createTestSeries);
router.get('/test-series', testSeriesController.getAllTestSeries);
router.get('/test-series/active', testSeriesController.getActiveTestSeries);
router.get('/test-series/:id', testSeriesController.getTestSeriesById);
router.put('/test-series/:id', testSeriesController.updateTestSeries);
router.delete('/test-series/:id', testSeriesController.deleteTestSeries);

module.exports = router;
