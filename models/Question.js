const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema(
  {
    testSeriesId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'TestSeries',
      required: true,
    },
    questionText: {
      type: String,
      required: [true, 'Question text is required'],
      trim: true,
    },
    options: {
      type: [String],
      required: [true, 'Options are required'],
      validate: {
        validator: function (v) {
          return Array.isArray(v) && v.length >= 2;
        },
        message: 'At least two options are required',
      },
    },
    correctAnswer: {
      type: String,
      required: [true, 'Correct answer is required'],
    },
  },
  {
    timestamps: true,
  }
);

// ✅ Add this method
questionSchema.statics.updateById = async function (id, updateData) {
  try {
    const updatedQuestion = await this.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    });
    return updatedQuestion;
  } catch (err) {
    throw new Error('Error updating question: ' + err.message);
  }
};

module.exports = mongoose.model('Question', questionSchema);
