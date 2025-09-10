const express = require('express');
const router = express.Router();

const testController = require('../controllers/StudentTestController'); // submitTest & getTestResult

// 📌 Test Submission and Result
router.post('/student/tests/:id/submit', testController.submitTest);
router.get('/student/tests/:studentId/:testSeriesId/result', testController.getTestResult);

// 📊 Admin Analytics
router.get('/stats/attempts/:id', testController.getAttemptStats);
router.get('/results/by-test/:id', testController.getResultsByTest);
router.get('/results/by-subject/:subject', testController.getResultsBySubject);
router.get('/averages', testController.getTestAverages);

module.exports = router;
