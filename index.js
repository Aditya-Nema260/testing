const express = require("express");
const app = express();
const connectDB = require("./config/db");
const User = require("./models/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const cookieParser = require("cookie-parser");
const userAuth = require("./middlewares/auth");
connectDB();
app.use(express.json());
app.use(cookieParser());

app.get("/hello", (req, res) => {
  res.status(200).json({ message: "hello" });
});

app.get("/user/:emailID", async (req, res) => {
  const { emailID } = req.params;
  try {
    const foundUser = await User.findOne({ email: emailID });

    if (!foundUser) {
      throw new Error("User not found");
    }

    res.status(200).json({
      message: "User found",
      user: foundUser,
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.post("/register", async (req, res) => {
  try {
    const { firstName, lastName, email, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      firstName,
      lastName,
      email,
      password: hashedPassword,
    });

    res.status(201).json({
      message: "User created",
      user: user,
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      throw new Error("No user found with this email");
    }
    const checkPass = await bcrypt.compare(password, user.password);
    if (!checkPass) {
      throw new Error("Please enter valid password");
    }
    const token = await jwt.sign({ _id: user._id }, "devtinder");
    console.log("JWT ", token);

    res.cookie("token", token);
    res.status(200).json({
      message: "Login Successfull",
      user: user,
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.get("/profile",userAuth, async (req, res) => {
  try {
    const user = req.user
    res.send(user);
  } catch (error) {
    res.status(404).send("ERROR " + err.message)
  }
});
app.put("/update/:userID", async (req, res) => {
  const { userID } = req.params;
  try {
    const updatedUser = await User.findByIdAndUpdate(userID, req.body, {
      new: true,
      runValidators: true,
    });

    if (!updatedUser) {
      throw new Error("User not found to update");
    }

    res.status(200).json({
      message: "User replaced",
      user: updatedUser,
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.patch("/edit/:userID", async (req, res) => {
  const { userID } = req.params;
  try {
    const patchedUser = await User.findByIdAndUpdate(userID, req.body, {
      new: true,
      runValidators: true,
    });

    if (!patchedUser) {
      throw new Error("User not found for patch");
    }

    res.status(200).json({
      message: "User updated",
      user: patchedUser,
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.delete("/remove/:userID", async (req, res) => {
  const { userID } = req.params;
  try {
    const deletedUser = await User.findByIdAndDelete(userID);

    if (!deletedUser) {
      throw new Error("User not found to delete");
    }

    res.status(200).json({
      message: "User deleted",
      user: deletedUser,
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.listen(3000, () => {
  console.log("server started");
});
