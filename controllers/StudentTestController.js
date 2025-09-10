const StudentTest = require('../models/StudentTest');
const Question = require('../models/Question');
const TestSeries = require('../models/TestSeries');
const Student = require('../models/Student'); // Assuming you have a Student model

// ✅ Submit Test (Only Once)
exports.submitTest = async (req, res) => {
  try {
    const studentId = req.body.studentId;
    const testSeriesId = req.params.id;
    const submittedAnswers = req.body.answers; // [{ questionId, selectedAnswer }]
    // console.log('data', req.body);

    // ❌ Check if already attempted
    const alreadyAttempted = await StudentTest.findOne({ studentId, testSeriesId });
    if (alreadyAttempted) {
      return res.status(400).json({ error: 'Test already attempted.' });
    }

    // ✅ Fetch correct answers
    const questionIds = submittedAnswers.map(ans => ans.questionId);
    const questions = await Question.find({ _id: { $in: questionIds } });

    if (!questions.length) {
      return res.status(400).json({ error: 'Invalid question IDs submitted.' });
    }

    // ✅ Ensure all questions belong to the test series
    const invalidQuestion = questions.find(q => q.testSeriesId.toString() !== testSeriesId);
    if (invalidQuestion) {
      return res.status(403).json({ error: 'Question does not belong to the test series.' });
    }

    // 🧠 Evaluate
    let score = 0;
    const evaluatedAnswers = submittedAnswers.map(ans => {
      const question = questions.find(q => q._id.toString() === ans.questionId);
      const isCorrect = question?.correctAnswer === ans.selectedAnswer;
      if (isCorrect) score += 1;

      return {
        questionId: ans.questionId,
        selectedAnswer: ans.selectedAnswer,
        isCorrect,
      };
    });

    const totalQuestions = questions.length;
    const percentage = (score / totalQuestions) * 100;

    // 📝 Save result
    const submission = await StudentTest.create({
      studentId,
      testSeriesId,
      answers: evaluatedAnswers,
      score,
      totalQuestions,
      percentage: Math.round(percentage * 100) / 100, // round to 2 decimals
      status: 'submitted',
      submittedAt: new Date()
    });

    return res.status(201).json({
      message: 'Test submitted successfully',
      score,
      totalQuestions,
      percentage: Math.round(percentage * 100) / 100,
      submission
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message || 'Server error' });
  }
};

// ✅ View Result for a Test
exports.getTestResult = async (req, res) => {
  try {
    const { studentId, testSeriesId } = req.params; // ✅ from params
    // console.log("Student ID:", studentId);
    // console.log("Test Series ID:", testSeriesId);

    if (!studentId || !testSeriesId) {
      return res.status(400).json({ error: 'Student ID and Test Series ID are required.' });
    }

    const submission = await StudentTest.findOne({ studentId, testSeriesId })
      .populate('answers.questionId');

    if (!submission) {
      return res.status(404).json({ error: 'Result not found or test not submitted.' });
    }

    const result = {
      score: submission.score,
      totalQuestions: submission.totalQuestions,
      percentage: submission.percentage,
      submittedAt: submission.submittedAt,
      answers: submission.answers.map((ans) => ({
        questionText: ans.questionId?.questionText || `Missing (ID: ${ans.questionId?._id || 'unknown'})`,
        selectedAnswer: ans.selectedAnswer,
        correctAnswer: ans.questionId?.correctAnswer || 'N/A',
        isCorrect: ans.isCorrect,
      })),
    };

    res.json(result);
  } catch (err) {
    console.error('Error in getTestResult:', err.message);
    res.status(500).json({ error: err.message });
  }
};


 
// 1️⃣ Total Attempted and Not Attempted Students for a Test
exports.getAttemptStats = async (req, res) => {
  try {
    const testSeriesId = req.params.id;

    if (!testSeriesId) {
      return res.status(400).json({ error: 'TestSeries ID is required' });
    }

    // ✅ Get student IDs who submitted the test
    const attemptedStudentIds = await StudentTest.find({ testSeriesId }).distinct('studentId');

    // ✅ Get all registered students
    const allStudents = await Student.find({}, '_id name email'); // select basic details if needed

    const attempted = attemptedStudentIds.length;
    const total = allStudents.length;
    const notAttempted = total - attempted;

    const attemptedSet = new Set(attemptedStudentIds.map(id => id.toString()));
    const notAttemptedStudents = allStudents.filter(
      student => !attemptedSet.has(student._id.toString())
    );

    res.json({
      testSeriesId,
      totalStudents: total,
      attempted,
      notAttempted,
      attemptedStudentIds,
      notAttemptedStudentIds: notAttemptedStudents.map(s => s._id),
    });


  } catch (err) {
    console.error('Error in getAttemptStats:', err.message);
    res.status(500).json({ error: err.message });
  }
};


// 2️⃣ Get all results for a Test with optional sort and filters
exports.getResultsByTest = async (req, res) => {
  try {
    const testSeriesId = req.params.id;
    const { sortBy = 'score', order = 'desc' } = req.query;

    const results = await StudentTest.find({ testSeriesId, status: 'submitted' })
      .populate('studentId', 'name email')
      .sort({ [sortBy]: order === 'asc' ? 1 : -1 });

    res.json(results);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 3️⃣ Filter test results by subject
exports.getResultsBySubject = async (req, res) => {
  try {
    const subject = req.params.subject;

    // Get all testSeries for that subject
    const testSeriesList = await TestSeries.find({ subject }).select('_id');
    const testIds = testSeriesList.map(t => t._id);

    const results = await StudentTest.find({ testSeriesId: { $in: testIds }, status: 'submitted' })
      .populate('studentId', 'name email')
      .populate('testSeriesId', 'title subject')
      .sort({ score: -1 });

    res.json(results);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 4️⃣ Get average score and percentage for a Test
exports.getTestAverages = async (req, res) => {
  try {
    const testSeriesId = req.params.id;

    const results = await StudentTest.find({ testSeriesId, status: 'submitted' });

    if (!results.length) {
      return res.status(404).json({ error: 'No submissions found for this test.' });
    }

    const totalScore = results.reduce((sum, r) => sum + r.score, 0);
    const totalPercentage = results.reduce((sum, r) => sum + r.percentage, 0);

    const avgScore = totalScore / results.length;
    const avgPercentage = totalPercentage / results.length;

    res.json({
      testSeriesId,
      averageScore: Math.round(avgScore * 100) / 100,
      averagePercentage: Math.round(avgPercentage * 100) / 100,
      totalSubmissions: results.length
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
