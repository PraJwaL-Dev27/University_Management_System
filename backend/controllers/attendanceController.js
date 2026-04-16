const Model = require('../models/Attendance');

// CREATE
exports.create = async (req, res) => {
  try {
    let { student, date, status } = req.body;

    status = (status || "").toLowerCase();

    if (!["present", "absent"].includes(status)) {
      return res.status(400).json({ msg: "Invalid status" });
    }

    const attendance = await Model.create({
      student,
      date,
      status
    });

    res.json(attendance);

  } catch (err) {
    console.log(err);
    res.status(500).json({ msg: "Create failed" });
  }
};

// READ
exports.getAll = async (req, res) => {
  try {
    const data = await Model.find().populate("student");
    res.json(data);
  } catch (err) {
    res.status(500).json({ msg: "Fetch failed" });
  }
};

// 🔥 UPDATE
exports.update = async (req, res) => {
  try {
    let { student, date, status } = req.body;

    console.log("UPDATE BODY:", req.body); // 🔍 DEBUG

    status = (status || "").toLowerCase();

    if (!["present", "absent"].includes(status)) {
      return res.status(400).json({ msg: "Invalid status" });
    }

    const updated = await Model.findByIdAndUpdate(
      req.params.id,
      {
        $set: {
          student,
          date,
          status
        }
      },
      { new: true }
    );

    res.json(updated);

  } catch (err) {
    console.log("UPDATE ERROR:", err);
    res.status(500).json({ msg: "Update failed" });
  }
};
exports.delete = async (req, res) => {
  try {
    await Model.findByIdAndDelete(req.params.id);
    res.json({ msg: "Deleted" });
  } catch (err) {
    console.log(err);
    res.status(500).json({ msg: "Delete failed" });
  }
};