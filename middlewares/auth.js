const jwt = require("jsonwebtoken");
const User = require("../models/User");
const userAuth = async (req, res, next) => {
  try {
    const { token } = req.cookies;

    if (!token) {
      throw new Error("No token found");
    }

    const verifiedToken = await jwt.verify(token, "devtinder");

    const { _id } = verifiedToken;

    const user = await User.findById(_id);

    console.log(user);

    if (!user) {
      throw new Error("User not found");
    }
    req.user = user;
    next();
  } catch (error) {
    res.status(400).send("Error  " + error.message);
  }
};

module.exports = userAuth;
