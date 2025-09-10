const Question = require('../models/Question');

// ✅ Add a Single Question
exports.addQuestion = async (req, res) => {
  try {
    const { testSeriesId, questionText, options, correctAnswer } = req.body;
    // console.log(req.body);
    const question = await Question.create({
      testSeriesId,
      questionText,
      options,
      correctAnswer,
    });

    res.status(201).json({ message: 'Question added successfully', question });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// ✅ Add Multiple Questions at Once
exports.addManyQuestions = async (req, res) => {
  try {
    const testSeriesId = req.params.id;
    const questions = req.body; // array

    const formattedQuestions = questions.map((q) => ({
      testSeriesId,
      questionText: q.questionText,
      options: q.options,
      correctAnswer: q.correctAnswer,
    }));

    const created = await Question.insertMany(formattedQuestions);
    res.status(201).json({ message: 'Questions added successfully', created });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// ✅ Get All Questions for a Test Series
exports.getQuestionsByTestSeries = async (req, res) => {
  try {
    const testSeriesId = req.params.testSeriesId;

    const questions = await Question.find({ testSeriesId });
    res.json(questions);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ✅ Get a Single Question by ID
exports.getQuestionById = async (req, res) => {
  try {
    const question = await Question.findById(req.params.id);
    if (!question) return res.status(404).json({ error: 'Question not found' });

    res.json(question);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ✅ Delete a Question
exports.deleteQuestion = async (req, res) => {
  try {
    const deleted = await Question.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Question not found' });

    res.json({ message: 'Question deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};



exports.updateQuestionHandler = async (req, res) => {
  try {
    const updated = await Question.updateById(req.params.id, req.body);
    console.log(req)
    if (!updated) return res.status(404).json({ message: 'Question not found' });
    res.json({ message: 'Question updated successfully', question: updated });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
