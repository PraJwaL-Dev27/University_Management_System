const Model = require('../models/Student');

// CREATE
exports.create = async (req, res) => {
  try {
    const { name, email } = req.body;

    const data = await Model.create({ name, email });

    res.json(data);
  } catch (err) {
    console.log(err);
    res.status(500).json({ msg: "Create failed" });
  }
};

// READ
exports.getAll = async (req, res) => {
  const data = await Model.find();
  res.json(data);
};

// UPDATE
exports.update = async (req, res) => {
  try {
    const data = await Model.findByIdAndUpdate(
      req.params.id,
      {
        name: req.body.name,
        email: req.body.email
      },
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