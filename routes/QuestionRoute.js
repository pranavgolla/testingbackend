const express = require('express');
const router = express.Router();
const questionController = require('../controllers/QuestionController');

router.post('/question', questionController.addQuestion);
router.post('/test-series/:id/questions', questionController.addManyQuestions);
router.get('/test-series/:testSeriesId/questions', questionController.getQuestionsByTestSeries);
router.get('/question/:id', questionController.getQuestionById);
router.delete('/question/:id', questionController.deleteQuestion);
router.put('/question/:id', questionController.updateQuestionHandler);

module.exports = router;
