const Model = require('../models/Teacher');

exports.create = async (req, res) => {
  try {
    const t = await Model.create(req.body);
    res.json(t);
  } catch (err) {
    console.log(err);
    res.status(500).json({ msg: "Create failed" });
  }
};

exports.getAll = async (req, res) => {
  res.json(await Model.find());
};

exports.update = async (req, res) => {
  const t = await Model.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(t);
};

exports.delete = async (req, res) => {
  await Model.findByIdAndDelete(req.params.id);
  res.json({ msg: "Deleted" });
};