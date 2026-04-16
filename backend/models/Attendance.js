const mongoose = require('mongoose');

const attendanceSchema = new mongoose.Schema({
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Student'
  },

  date: {
    type: String
  },

  status: {
    type: String,
    enum: ['present', 'absent'],   // 🔥 FIXED (lowercase only)
    default: 'present'
  }
});

module.exports = mongoose.model('Attendance', attendanceSchema);