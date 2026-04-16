const mongoose = require('mongoose');

const resultSchema = new mongoose.Schema({
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Student',
    required: true
  },

  course: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Course',
    required: true
  },

  obtainedMarks: {
    type: Number,
    required: true
  },

  maxMarks: {
    type: Number,
    required: true
  }
});

module.exports = mongoose.model('Result', resultSchema);