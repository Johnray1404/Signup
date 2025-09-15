const express = require("express");
const router = express.Router();
const userController = require("./controllers/userController");
const path = require("path");

router.get("/", (req, res) => {
  res.render("signup"); 
});
router.post("/signup", userController.signup);
router.get("/users", userController.getUsers);
router.put("/users/:id", userController.updateUser);
router.patch("/users/:id", userController.updateUser);
router.delete("/users/:id", userController.deleteUser);
router.get("/login", userController.getLogin);

module.exports = router;
