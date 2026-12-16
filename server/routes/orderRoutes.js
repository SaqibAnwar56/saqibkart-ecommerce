import express from "express";
import { addOrderItems, getMyOrders, getOrderById, updateOrderToPaid, updateOrderToDelivered, updateOrderStatus, cancelMyOrder, canReviewProduct, getOrders, getOrderStats } from "../controllers/orderController.js";
import { protect, admin } from "../middleware/authMiddleware.js";

const router = express.Router();
router.route("/").post(protect, addOrderItems).get(protect, admin, getOrders);
router.route("/stats").get(protect, admin, getOrderStats);
router.route("/myorders").get(protect, getMyOrders);
router.route("/:id").get(protect, getOrderById);
router.get("/:id/review-eligibility", protect, canReviewProduct);
router.put("/:id/cancel", protect, cancelMyOrder);
router.route("/:id/pay").put(protect, admin, updateOrderToPaid);
router.route("/:id/deliver").put(protect, admin, updateOrderToDelivered);
router.route("/:id/status").put(protect, admin, updateOrderStatus);
export default router;
