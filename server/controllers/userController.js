import asyncHandler from "express-async-handler";
import User from "../models/User.js";
import Order from "../models/Order.js";
import Product from "../models/Product.js";

const getUsers = asyncHandler(async (req, res) => {
  res.json(await User.find({}).select("-password -resetPasswordToken -resetPasswordExpires").sort({ createdAt: -1 }));
});

const getUserDetails = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id).select("-password -resetPasswordToken -resetPasswordExpires");
  if (!user) { res.status(404); throw new Error("Customer not found"); }
  const orders = await Order.find({ user: user._id }).sort({ createdAt: -1 });
  const reviewProducts = await Product.find({ "reviews.user": user._id })
    .select("name image category reviews")
    .lean();
  const reviews = [];
  for (const product of reviewProducts) {
    for (const review of product.reviews || []) {
      if (review.user?.toString() === user._id.toString()) {
        reviews.push({
          _id: review._id,
          rating: review.rating,
          comment: review.comment,
          createdAt: review.createdAt,
          product: { _id: product._id, name: product.name, image: product.image, category: product.category },
        });
      }
    }
  }
  reviews.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  const addresses = [];
  for (const order of orders) {
    const key = JSON.stringify(order.shippingAddress);
    if (!addresses.some((a) => JSON.stringify(a) === key)) addresses.push(order.shippingAddress);
  }
  res.json({ user, orders, addresses, reviews });
});

const deleteUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) { res.status(404); throw new Error("User not found"); }
  if (user.isAdmin) { res.status(400); throw new Error("Cannot delete an admin user"); }
  await user.deleteOne();
  res.json({ message: "User removed" });
});

const updateUserAdmin = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) { res.status(404); throw new Error("User not found"); }
  if (user._id.toString() === req.user._id.toString() && req.body.isAdmin === false) { res.status(400); throw new Error("You cannot remove your own admin access"); }
  user.isAdmin = Boolean(req.body.isAdmin);
  await user.save();
  res.json({ _id: user._id, name: user.name, username: user.username, email: user.email, isAdmin: user.isAdmin });
});

export { getUsers, getUserDetails, deleteUser, updateUserAdmin };
