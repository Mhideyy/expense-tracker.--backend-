import userModel from "../models/user.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

const createUser = async (req, res) => {
  const { password, ...others } = req.body;
  try {
    // hashing the password using bcrypt with a salt of 10 rounds
    const hashedPassword = bcrypt.hashSync(password, 10);
    // creating a new user with the hashed password and other details
    const newUser = new userModel({ ...others, password: hashedPassword });
    await newUser.save();
    res.status(201).json(newUser);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const loginUser = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await userModel.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    const isMatched = bcrypt.compareSync(password, user.password);
    if (!isMatched) {
      return res.status(401).json({ message: "Invalid credentials" });
    }
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "30mins",
    });
    res
      .cookie("user_token", token)
      .status(200)
      .json({ message: "Login successful" });
  } catch (error) {
    res.status(500).json({ message: error.message }).console.log(error);
  }
};

const logoutUser = async (req, res) => {
  try {
    return res
      .clearCookie("user_token")
      .status(200)
      .json({ message: "logout successful" });
  } catch (error) {
    res.status(500).json({ message: error.message }).console.log(error);
  }
};

export { createUser, loginUser, logoutUser };
