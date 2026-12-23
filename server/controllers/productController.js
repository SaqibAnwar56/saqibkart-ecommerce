import asyncHandler from "express-async-handler";
import Product from "../models/Product.js";
import { notifyAdmins } from "../utils/createAdminNotifications.js";
import Order from "../models/Order.js";

// @desc  Fetch all products (with search, category filter, pagination)
// @route GET /api/products
// @access Public
const getProducts = asyncHandler(async (req, res) => {
  const pageSize = Math.min(Number(req.query.limit) || 24, 100);
  const page = Number(req.query.pageNumber) || 1;

  const keyword = req.query.keyword
    ? { name: { $regex: req.query.keyword, $options: "i" } }
    : {};

  const category = req.query.category ? { category: req.query.category } : {};

  const filter = { ...keyword, ...category, isDeleted: { $ne: true } };

  const count = await Product.countDocuments(filter);
  const products = await Product.find(filter)
    .limit(pageSize)
    .skip(pageSize * (page - 1))
    .sort({ createdAt: -1 });

  res.json({ products, page, pages: Math.ceil(count / pageSize), count });
});


const getAdminProducts = asyncHandler(async (req, res) => {
  const pageSize = Math.min(Number(req.query.limit) || 100, 100);
  const page = Math.max(Number(req.query.pageNumber) || 1, 1);
  const keyword = req.query.keyword
    ? { name: { $regex: req.query.keyword.replace(/[.*+?^${}()|[\]\\]/g, "\\// @desc  Fetch single product"), $options: "i" } }
    : {};
  const category = req.query.category ? { category: req.query.category } : {};
  const filter = { ...keyword, ...category };

  const count = await Product.countDocuments(filter);
  const products = await Product.find(filter)
    .limit(pageSize)
    .skip(pageSize * (page - 1))
    .sort({ createdAt: -1 });

  res.json({ products, page, pages: Math.ceil(count / pageSize), count });
});

// @desc  Fetch single product
// @route GET /api/products/:id
// @access Public
const getProductById = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (product && !product.isDeleted) {
    res.json(product);
  } else {
    res.status(404);
    throw new Error("Product not found");
  }
});

// @desc  Create a product
// @route POST /api/products
// @access Private/Admin
const createProduct = asyncHandler(async (req, res) => {
  const { name, price, description, image, category, countInStock } = req.body;

  const product = new Product({
    name: name || "Sample name",
    isDeleted: false,
    price: price || 0,
    user: req.user._id,
    image: image || "/images/sample.jpg",
    category: category || "Uncategorized",
    countInStock: countInStock || 0,
    description: description || "Sample description",
  });

  const createdProduct = await product.save();
  res.status(201).json(createdProduct);
});

// @desc  Update a product
// @route PUT /api/products/:id
// @access Private/Admin
const updateProduct = asyncHandler(async (req, res) => {
  const { name, price, description, image, category, countInStock } = req.body;

  const product = await Product.findById(req.params.id);

  if (product) {
    product.name = name ?? product.name;
    product.price = price ?? product.price;
    product.description = description ?? product.description;
    product.image = image ?? product.image;
    product.category = category ?? product.category;
    product.countInStock = countInStock ?? product.countInStock;

    const updatedProduct = await product.save();
    res.json(updatedProduct);
  } else {
    res.status(404);
    throw new Error("Product not found");
  }
});

// @desc  Delete a product
// @route DELETE /api/products/:id
// @access Private/Admin
const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (product) {
    product.isDeleted = true;
    await product.save();
    res.json({ message: "Product archived" });
  } else {
    res.status(404);
    throw new Error("Product not found");
  }
});


const restoreProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) {
    res.status(404);
    throw new Error("Product not found");
  }

  product.isDeleted = false;
  await product.save();
  res.json({ message: "Product restored", product });
});

// @desc  Create new review
// @route POST /api/products/:id/reviews
// @access Private
const createProductReview = asyncHandler(async (req, res) => {
  const { rating, comment } = req.body;
  const numericRating = Number(rating);
  const cleanComment = String(comment || "").trim();
  if (!Number.isInteger(numericRating) || numericRating < 1 || numericRating > 5 || cleanComment.length < 3 || cleanComment.length > 1000) {
    res.status(400);
    throw new Error("Please provide a rating from 1 to 5 and a review between 3 and 1000 characters");
  }
  const product = await Product.findById(req.params.id);

  if (product) {
    const deliveredOrder = await Order.findOne({ user: req.user._id, $or: [{ orderStatus: "DELIVERED" }, { isDelivered: true }], "orderItems.product": product._id });
    if (!deliveredOrder) { res.status(403); throw new Error("You can review this product after your order is delivered."); }
    const alreadyReviewed = product.reviews.find(
      (r) => r.user.toString() === req.user._id.toString()
    );

    if (alreadyReviewed) {
      res.status(400);
      throw new Error("Product already reviewed");
    }

    const review = {
      name: req.user.name,
      rating: numericRating,
      comment: cleanComment,
      user: req.user._id,
    };

    product.reviews.push(review);
    product.numReviews = product.reviews.length;
    product.rating =
      product.reviews.reduce((acc, item) => item.rating + acc, 0) /
      product.reviews.length;

    await product.save();

    await notifyAdmins({
      type: "NEW_REVIEW",
      title: "New customer review",
      message: `${req.user.name} reviewed ${product.name} with ${numericRating}/5.`,
      product: product._id,
      customer: req.user._id,
    });

    res.status(201).json({ message: "Review added" });
  } else {
    res.status(404);
    throw new Error("Product not found");
  }
});

const getAllReviews = asyncHandler(async (req, res) => {
  const products = await Product.find({ "reviews.0": { $exists: true } })
    .select("name image category reviews")
    .populate("reviews.user", "name username email")
    .sort({ updatedAt: -1 });

  const reviews = [];
  for (const product of products) {
    for (const review of product.reviews) {
      reviews.push({
        _id: review._id,
        rating: review.rating,
        comment: review.comment,
        createdAt: review.createdAt,
        customer: review.user,
        product: { _id: product._id, name: product.name, image: product.image, category: product.category },
      });
    }
  }

  reviews.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  res.json({ reviews, count: reviews.length });
});

const deleteProductReview = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) {
    res.status(404);
    throw new Error("Product not found");
  }

  const before = product.reviews.length;
  product.reviews = product.reviews.filter((review) => review._id.toString() !== req.params.reviewId);
  if (product.reviews.length === before) {
    res.status(404);
    throw new Error("Review not found");
  }

  product.numReviews = product.reviews.length;
  product.rating = product.reviews.length
    ? product.reviews.reduce((sum, review) => sum + review.rating, 0) / product.reviews.length
    : 0;
  await product.save();
  res.json({ message: "Review removed" });
});

export {
  getProducts,
  getAdminProducts,
  getAllReviews,
  deleteProductReview,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  restoreProduct,
  createProductReview,
};
