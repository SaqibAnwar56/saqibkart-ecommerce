import express from "express";
import {
  getProducts,
  getAdminProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  restoreProduct,
  createProductReview,
  getAllReviews,
  deleteProductReview,
} from "../controllers/productController.js";
import { protect, admin } from "../middleware/authMiddleware.js";

const router = express.Router();

router.route("/").get(getProducts).post(protect, admin, createProduct);
router.get("/admin", protect, admin, getAdminProducts);
router.get("/reviews", protect, admin, getAllReviews);
router.patch("/:id/restore", protect, admin, restoreProduct);
router
  .route("/:id")
  .get(getProductById)
  .put(protect, admin, updateProduct)
  .delete(protect, admin, deleteProduct);
router.route("/:id/reviews").post(protect, createProductReview);
router.delete("/:id/reviews/:reviewId", protect, admin, deleteProductReview);

export default router;
