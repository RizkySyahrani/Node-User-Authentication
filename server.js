const express = require("express");
const app = express();
const bcrypt = require("bcrypt");

app.use(express.json());

const users = [];

app.get("/users", (req, res) => {
  res.json(users);
});

app.post("/users", async (req, res) => {
  try {
    const salt = await bcrypt.genSalt(10);
    const hashsedPassword = await bcrypt.hash(req.body.password, salt);
    console.log(hashsedPassword);
    console.log(salt);
    const { name, password } = req.body;
    users.push({ name, password });
    res.status(201).json({ message: "User created successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
});

app.post("/users/login", async (req, res) => {
  const user = await users.find(user.name === req.body.name);
  if (user == null) {
    return res.status(400).json({ message: "Cannot find user" });
  }
  try {
    if (await bcrypt.compare(req.body.password, user.password)) {
      res.json({ message: "Login successful" });
    } else {
      res.json({ message: "Invalid password" });
    }
  } catch {
    res.status(500).json({ message: "Cannot find user" });
  }
});

app.listen(3000);
