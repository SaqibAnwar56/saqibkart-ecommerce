import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { getEasypaisaConfig } from "../controllers/paymentController.js";
const router = express.Router();
router.get("/easypaisa", protect, getEasypaisaConfig);
export default router;
