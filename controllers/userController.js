const UserModel = require("../models/userModel");


//POST
exports.signup = async (req, res) => {
  try {
    console.log("Signup route hit:", req.body);
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).send("All fields required");
    }

    await UserModel.createUser({ name, email, password });
    res.redirect("/login");
  } catch (err) {
    res.status(500).send(err.message);
  }
};



//GET
exports.getUsers = async (req, res) => {
  try {
    const users = await UserModel.getAllUsers();
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// UPDATE
exports.updateUser = async (req, res) => {
  try {
    const { id } = req.params; // user ID from URL
    const updatedData = req.body;

    const updatedUser = await UserModel.updateUser(id, updatedData);
    res.json({ message: "User updated", user: updatedUser });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE
exports.deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    await UserModel.deleteUser(id);
    res.json({ message: "User deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


exports.getLogin = (req, res) => {
  res.render("login");
}