const User = require("../models/User");

exports.getUsers = async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch {
    res.status(500).json({ msg: "Error fetching users" });
  }
};

exports.updateUser = async (req, res) => {
  try {
    const { role, isActive } = req.body;

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { role, isActive },
      { new: true }
    );

    res.json(user);
  } catch {
    res.status(500).json({ msg: "Error updating user" });
  }
};