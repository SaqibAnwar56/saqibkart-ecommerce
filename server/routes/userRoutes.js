import express from "express";
import { getUsers, getUserDetails, deleteUser, updateUserAdmin } from "../controllers/userController.js";
import { protect, admin } from "../middleware/authMiddleware.js";
const router = express.Router();
router.route("/").get(protect, admin, getUsers);
router.route("/:id").get(protect, admin, getUserDetails).delete(protect, admin, deleteUser).put(protect, admin, updateUserAdmin);
export default router;
