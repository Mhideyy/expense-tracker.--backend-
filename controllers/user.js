import userModel from "../models/user.js";
import bcrypt from "bcryptjs";

// update password
const newPassword = async (req, res) => {
  const { oldPassword, newPassword } = req.body;
  const { id } = req.user;
  try {
    const user = await userModel.findById(id);

    const isMatched = bcrypt.compareSync(oldPassword, user.password);
    if (!isMatched) {
      return res.status(402).json({ message: "old password is incorrect" });
    } else if (oldPassword === newPassword) {
      return res
        .status(400)
        .json({ message: "new password cannot be the same as old password" });
    }
    const hashedPassword = bcrypt.hashSync(newPassword, 10);
    await userModel.findByIdAndUpdate(id, { password: hashedPassword });
    res.status(200).json({ message: "password updated successfully" });
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
};

// update user
const updateUser = async (req, res) => {
  const { id } = req.user;
  try {
    const { email, age, name } = req.body;
    const user = await userModel.findByIdAndUpdate(
      id,
      { email, age, name },
      { new: true },
    );
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json(user).json({ message: "User updated successfully" });
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
};

// delete user
const deleteUser = async (req, res) => {
  const { id } = req.user;
  try {
    const user = await userModel.findByIdAndDelete(id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res
      .clearCookie("user_token")
      .status(200)
      .json({ message: "User deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
};

export { newPassword, deleteUser, updateUser };
