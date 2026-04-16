const Model = require('../models/Result');

// CREATE
exports.create = async (req, res) => {
  try {
    let { student, course, obtainedMarks, maxMarks } = req.body;

    console.log("BODY:", req.body); // 🔍 DEBUG

    // 🔥 convert to number (IMPORTANT)
    obtainedMarks = Number(obtainedMarks);
    maxMarks = Number(maxMarks);

    if (!student || !course || !obtainedMarks || !maxMarks) {
      return res.status(400).json({ msg: "All fields required" });
    }

    const result = await Model.create({
      student,
      course,
      obtainedMarks,
      maxMarks
    });

    res.json(result);

  } catch (err) {
    console.log("RESULT ERROR:", err);
    res.status(500).json({ msg: "Create failed" });
  }
};

// READ
exports.getAll = async (req, res) => {
  try {
    const data = await Model.find()
      .populate("student", "name")
      .populate("course", "name");

    res.json(data);
  } catch (err) {
    console.log(err);
    res.status(500).json({ msg: "Fetch failed" });
  }
};

// UPDATE
exports.update = async (req, res) => {
  try {
    const { student, course, obtainedMarks, maxMarks } = req.body;

    const updated = await Model.findByIdAndUpdate(
      req.params.id,
      {
        $set: { student, course, obtainedMarks, maxMarks }
      },
      { new: true }
    );

    res.json(updated);
  } catch (err) {
    console.log(err);
    res.status(500).json({ msg: "Update failed" });
  }
};

// DELETE
exports.delete = async (req, res) => {
  try {
    await Model.findByIdAndDelete(req.params.id);
    res.json({ msg: "Deleted" });
  } catch (err) {
    res.status(500).json({ msg: "Delete failed" });
  }
};