const express = require("express");
const app = express();
const router = require("./router");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Views
app.set("view engine", "ejs");
app.set("views", "./views");

// Routes
app.use("/", router);

// Run server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
