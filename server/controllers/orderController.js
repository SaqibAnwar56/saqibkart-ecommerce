import asyncHandler from "express-async-handler";
import Order from "../models/Order.js";
import Product from "../models/Product.js";
import User from "../models/User.js";
import { notifyAdmins } from "../utils/createAdminNotifications.js";

const addOrderItems = asyncHandler(async (req, res) => {
  const { orderItems, shippingAddress, paymentMethod = "COD", paymentReference = "" } = req.body;
  if (!orderItems?.length) { res.status(400); throw new Error("No order items"); }
  if (!shippingAddress?.address || !shippingAddress?.city || !shippingAddress?.postalCode || !shippingAddress?.country) {
    res.status(400); throw new Error("Complete delivery details are required");
  }
  if (!["COD", "EASYPAISA"].includes(paymentMethod)) { res.status(400); throw new Error("Unsupported payment method"); }
  const country = String(shippingAddress.country).trim().toLowerCase();
  if (paymentMethod === "COD" && country !== "pakistan") {
    res.status(400); throw new Error("Cash on Delivery is currently available only within Pakistan.");
  }
  if (paymentMethod === "EASYPAISA" && country !== "pakistan") {
    res.status(400); throw new Error("Easypaisa payments are currently available only within Pakistan.");
  }
  if (paymentMethod === "EASYPAISA" && !paymentReference.trim()) {
    res.status(400); throw new Error("Easypaisa transaction/reference number is required");
  }

  const normalizedItems = [];
  let itemsPrice = 0;
  for (const item of orderItems) {
    const product = await Product.findById(item.product || item._id);
    if (!product) { res.status(400); throw new Error(`Product not found: ${item.name}`); }
    const qty = Number(item.qty);
    if (!Number.isInteger(qty) || qty < 1) { res.status(400); throw new Error(`Invalid quantity for ${product.name}`); }
    if (product.countInStock < qty) { res.status(400); throw new Error(`${product.name} has insufficient stock`); }
    normalizedItems.push({ name: product.name, qty, image: product.image, price: product.price, product: product._id });
    itemsPrice += product.price * qty;
  }

  const shippingPrice = itemsPrice >= 2000 ? 0 : 250;
  const taxPrice = 0;
  const totalPrice = itemsPrice + shippingPrice;

  const order = await Order.create({
    orderItems: normalizedItems,
    user: req.user._id,
    shippingAddress: {
      address: String(shippingAddress.address).trim(), city: String(shippingAddress.city).trim(),
      postalCode: String(shippingAddress.postalCode).trim(), country: String(shippingAddress.country).trim(),
    },
    paymentMethod,
    paymentReference: paymentReference.trim(),
    itemsPrice,
    taxPrice,
    shippingPrice,
    totalPrice,
    isPaid: false,
    paymentStatus: "PENDING",
    orderStatus: "PLACED",
    statusHistory: [{ status: "PLACED", note: "Order placed successfully." }],
  });

  for (const item of order.orderItems) {
    await Product.findByIdAndUpdate(item.product, { $inc: { countInStock: -item.qty } });
  }

  await notifyAdmins({
    type: "NEW_ORDER",
    title: "New customer order",
    message: `${req.user.name} placed order #${order._id.toString().slice(-8)} for PKR ${order.totalPrice.toLocaleString()}.`,
    order: order._id,
    customer: req.user._id,
  });

  res.status(201).json(order);
});

const getMyOrders = asyncHandler(async (req, res) => {
  res.json(await Order.find({ user: req.user._id }).sort({ createdAt: -1 }));
});

const getOrderById = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id).populate("user", "name username email createdAt");
  if (!order) { res.status(404); throw new Error("Order not found"); }
  if (order.user._id.toString() !== req.user._id.toString() && !req.user.isAdmin) { res.status(401); throw new Error("Not authorized to view this order"); }
  res.json(order);
});

const updateOrderToPaid = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) { res.status(404); throw new Error("Order not found"); }
  if (!req.user.isAdmin && order.user.toString() !== req.user._id.toString()) { res.status(401); throw new Error("Not authorized"); }
  order.isPaid = true;
  order.paymentStatus = "PAID";
  if (order.orderStatus === "PLACED") { order.orderStatus = "CONFIRMED"; order.statusHistory.push({ status: "CONFIRMED", note: "Payment verified and order confirmed." }); }
  order.paymentReference = req.body.paymentReference || order.paymentReference;
  order.paidAt = new Date();
  res.json(await order.save());
});

const updateOrderToDelivered = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) { res.status(404); throw new Error("Order not found"); }
  // COD is collected on delivery; prepaid orders must be verified first.
  if (!order.isPaid && order.paymentMethod !== "COD") { res.status(400); throw new Error("Verify the payment before marking this order delivered."); }
  order.isDelivered = true;
  order.deliveredAt = new Date();
  order.orderStatus = "DELIVERED";
  order.statusHistory.push({ status: "DELIVERED", note: "Order delivered successfully." });
  if (order.paymentMethod === "COD" && !order.isPaid) {
    order.isPaid = true;
    order.paymentStatus = "PAID";
    order.paidAt = new Date();
  }
  res.json(await order.save());
});

const getOrders = asyncHandler(async (req, res) => {
  res.json(await Order.find({}).populate("user", "id name username email").sort({ createdAt: -1 }));
});

const updateOrderStatus = asyncHandler(async (req, res) => {
  const allowed = ["PLACED", "CONFIRMED", "PROCESSING", "SHIPPED", "OUT_FOR_DELIVERY", "DELIVERED", "CANCELLED"];
  const status = String(req.body.status || "").toUpperCase();
  if (!allowed.includes(status)) { res.status(400); throw new Error("Invalid order status"); }
  const order = await Order.findById(req.params.id);
  if (!order) { res.status(404); throw new Error("Order not found"); }
  if (order.orderStatus === "DELIVERED" || order.orderStatus === "CANCELLED") { res.status(400); throw new Error("This order is already closed"); }
  const sequence = ["PLACED", "CONFIRMED", "PROCESSING", "SHIPPED", "OUT_FOR_DELIVERY", "DELIVERED"];
  if (status !== "CANCELLED" && sequence.indexOf(status) < sequence.indexOf(order.orderStatus || "PLACED")) { res.status(400); throw new Error("Order status cannot move backwards."); }
  if (status === "DELIVERED") {
    if (!order.isPaid && order.paymentMethod !== "COD") { res.status(400); throw new Error("Verify the payment before marking this order delivered."); }
    order.isDelivered = true; order.deliveredAt = new Date();
    if (order.paymentMethod === "COD" && !order.isPaid) { order.isPaid = true; order.paymentStatus = "PAID"; order.paidAt = new Date(); }
  }
  if (status === "CANCELLED") order.isDelivered = false;
  order.orderStatus = status;
  order.statusHistory.push({ status, note: req.body.note || `Order status changed to ${status.replaceAll("_", " ").toLowerCase()}.` });
  res.json(await order.save());
});

const cancelMyOrder = asyncHandler(async (req, res) => {
  const order = await Order.findOne({ _id: req.params.id, user: req.user._id });
  if (!order) { res.status(404); throw new Error("Order not found"); }
  if (!["PLACED", "CONFIRMED"].includes(order.orderStatus)) { res.status(400); throw new Error("This order can no longer be cancelled."); }
  order.orderStatus = "CANCELLED";
  order.statusHistory.push({ status: "CANCELLED", note: "Cancelled by customer." });
  for (const item of order.orderItems) await Product.findByIdAndUpdate(item.product, { $inc: { countInStock: item.qty } });
  await order.save();
  res.json(order);
});

const canReviewProduct = asyncHandler(async (req, res) => {
  const delivered = await Order.findOne({ user: req.user._id, $or: [{ orderStatus: "DELIVERED" }, { isDelivered: true }], "orderItems.product": req.params.id });
  const product = await Product.findById(req.params.id).select("reviews");
  const reviewed = !!product?.reviews?.some(r => r.user.toString() === req.user._id.toString());
  res.json({ eligible: !!delivered && !reviewed, reviewed: !!reviewed });
});

const getOrderStats = asyncHandler(async (req, res) => {
  const [orders, users, products, revenue] = await Promise.all([
    Order.countDocuments(), User.countDocuments({ isAdmin: false }), Product.countDocuments(),
    Order.aggregate([{ $match: { isPaid: true } }, { $group: { _id: null, total: { $sum: "$totalPrice" } } }]),
  ]);
  res.json({ orders, users, products, revenue: revenue[0]?.total || 0 });
});

export { addOrderItems, getMyOrders, getOrderById, updateOrderToPaid, updateOrderToDelivered, updateOrderStatus, cancelMyOrder, canReviewProduct, getOrders, getOrderStats };
