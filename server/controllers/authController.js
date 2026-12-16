import asyncHandler from "express-async-handler";
import crypto from "crypto";
import User from "../models/User.js";
import generateToken from "../utils/generateToken.js";
import { notifyAdmins } from "../utils/createAdminNotifications.js";

const safeUser = (user, token) => ({
  _id: user._id,
  name: user.name,
  username: user.username,
  email: user.email,
  isAdmin: user.isAdmin,
  token,
});

const registerUser = asyncHandler(async (req, res) => {
  const { name, username, email, password } = req.body;
  if (!name || !email || !password) {
    res.status(400);
    throw new Error("Name, email and password are required");
  }
  const normalizedEmail = email.trim().toLowerCase();
  if (await User.findOne({ email: normalizedEmail })) {
    res.status(400);
    throw new Error("An account with this email already exists");
  }
  let normalizedUsername = username?.trim().toLowerCase();
  if (normalizedUsername && await User.findOne({ username: normalizedUsername })) {
    res.status(400);
    throw new Error("Username is already taken");
  }

  const user = await User.create({
    name: name.trim(),
    username: normalizedUsername || undefined,
    email: normalizedEmail,
    password,
  });
  const token = generateToken(res, user);
  await notifyAdmins({
    type: "NEW_CUSTOMER",
    title: "New customer joined",
    message: `${user.name} created a new customer account.`,
    customer: user._id,
  });
  res.status(201).json(safeUser(user, token));
});

const loginUser = asyncHandler(async (req, res) => {
  const { identifier, email, password } = req.body;
  const loginId = (identifier || email || "").trim().toLowerCase();
  if (!loginId || !password) {
    res.status(400);
    throw new Error("Username/email and password are required");
  }
  const user = await User.findOne({ $or: [{ email: loginId }, { username: loginId }] });
  if (user && await user.matchPassword(password)) {
    if (user.isAdmin) {
      res.status(403);
      throw new Error("This is an admin account. Use the Admin Login page.");
    }
    const token = generateToken(res, user);
    return res.json(safeUser(user, token));
  }
  res.status(401);
  throw new Error("Invalid username/email or password");
});

const adminLogin = asyncHandler(async (req, res) => {
  const { identifier, password } = req.body;
  const loginId = (identifier || "").trim().toLowerCase();
  if (!loginId || !password) {
    res.status(400);
    throw new Error("Admin username/email and password are required");
  }
  const user = await User.findOne({ $or: [{ email: loginId }, { username: loginId }] });
  if (!user || !user.isAdmin || !(await user.matchPassword(password))) {
    res.status(401);
    throw new Error("Invalid admin credentials");
  }
  const token = generateToken(res, user);
  res.json(safeUser(user, token));
});

const logoutUser = asyncHandler(async (req, res) => {
  await User.findByIdAndUpdate(req.user._id, { $inc: { tokenVersion: 1 } });
  res.json({ message: "Logged out successfully" });
});

const getUserProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  if (!user) { res.status(404); throw new Error("User not found"); }
  res.json({ _id: user._id, name: user.name, username: user.username, email: user.email, isAdmin: user.isAdmin });
});

const forgotPassword = asyncHandler(async (req, res) => {
  const email = (req.body.email || "").trim().toLowerCase();
  const user = await User.findOne({ email });
  if (!user) return res.json({ message: "If that email exists, a reset link has been prepared." });

  const rawToken = crypto.randomBytes(32).toString("hex");
  user.resetPasswordToken = crypto.createHash("sha256").update(rawToken).digest("hex");
  user.resetPasswordExpires = Date.now() + 30 * 60 * 1000;
  await user.save({ validateBeforeSave: false });

  const resetUrl = `${process.env.CLIENT_URL || "http://localhost:5173"}/reset-password/${rawToken}`;
  const payload = { message: "Password reset link prepared. It expires in 30 minutes." };
  if (process.env.NODE_ENV !== "production") payload.resetUrl = resetUrl;
  res.json(payload);
});

const resetPassword = asyncHandler(async (req, res) => {
  const hashedToken = crypto.createHash("sha256").update(req.params.token).digest("hex");
  const user = await User.findOne({ resetPasswordToken: hashedToken, resetPasswordExpires: { $gt: new Date() } });
  if (!user) { res.status(400); throw new Error("Reset link is invalid or expired"); }
  const { password } = req.body;
  if (!password || password.length < 6) { res.status(400); throw new Error("Password must be at least 6 characters"); }
  user.password = password;
  user.resetPasswordToken = null;
  user.resetPasswordExpires = null;
  user.tokenVersion += 1;
  await user.save();
  res.json({ message: "Password reset successful. Please sign in again." });
});

export { registerUser, loginUser, adminLogin, logoutUser, getUserProfile, forgotPassword, resetPassword };
