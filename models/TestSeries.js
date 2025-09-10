const mongoose = require('mongoose');

const testSeriesSchema = new mongoose.Schema({
  title: { type: String, required: true },
  subject: { type: String, required: true },
  description: String,
  durationInMinutes: { type: Number, required: true },
  totalQuestions: { type: Number }, // <-- OPTIONAL: for dashboard stats
  isActive: { type: Boolean, default: true },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'Admin', required: true },
}, { timestamps: true });

module.exports = mongoose.model('TestSeries', testSeriesSchema);