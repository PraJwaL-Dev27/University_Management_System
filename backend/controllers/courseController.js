const Model = require('../models/Course');

// CREATE
exports.create = async (req, res) => {
  try {
    const data = await Model.create(req.body);
    res.json(data);
  } catch (err) {
    console.log(err);
    res.status(500).json({ msg: "Create failed" });
  }
};

// READ
exports.getAll = async (req, res) => {
  try {
    const data = await Model.find().populate("teacher", "name");
    res.json(data);
  } catch (err) {
    res.status(500).json({ msg: "Fetch failed" });
  }
};

// UPDATE
exports.update = async (req, res) => {
  try {
    const data = await Model.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(data);
  } catch (err) {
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