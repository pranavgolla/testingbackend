const TestSeries = require('../models/TestSeries');

// ✅ Create a Test Series
exports.createTestSeries = async (req, res) => {
  try {
    const { title, subject, description, durationInMinutes, isActive, createdBy } = req.body;

    const testSeries = await TestSeries.create({
      title,
      subject,
      description,
      durationInMinutes,
      isActive,
      createdBy, // Admin ID should be passed from frontend
    });

    res.status(201).json({ message: 'Test Series created', testSeries });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// ✅ Get All Test Series (Admin)
exports.getAllTestSeries = async (req, res) => {
  try {
    const tests = await TestSeries.find().sort({ createdAt: -1 });
    res.json(tests);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ✅ Get Active Test Series (For Students)
exports.getActiveTestSeries = async (req, res) => {
  try {
    const activeTests = await TestSeries.find({ isActive: true }).sort({ createdAt: -1 });
    res.json(activeTests);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ✅ Get a Test Series by ID
exports.getTestSeriesById = async (req, res) => {
  try {
    const test = await TestSeries.findById(req.params.id);
    if (!test) return res.status(404).json({ error: 'Test Series not found' });
    res.json(test);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ✅ Update a Test Series
exports.updateTestSeries = async (req, res) => {
  try {
    const updated = await TestSeries.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!updated) return res.status(404).json({ error: 'Test Series not found' });
    res.json({ message: 'Test Series updated', updated });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ✅ Delete a Test Series
exports.deleteTestSeries = async (req, res) => {
  try {
    const deleted = await TestSeries.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Test Series not found' });
    res.json({ message: 'Test Series deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
