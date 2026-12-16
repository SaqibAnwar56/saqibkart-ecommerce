import jwt from "jsonwebtoken";
import asyncHandler from "express-async-handler";
import User from "../models/User.js";

const protect = asyncHandler(async (req, res, next) => {
  let token = req.headers.authorization;
  if (token && token.startsWith("Bearer")) {
    try {
      token = token.split(" ")[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      const user = await User.findById(decoded.userId).select("-password");
      if (!user || user.tokenVersion !== (decoded.tokenVersion ?? 0)) throw new Error("Token revoked");
      req.user = user;
      next();
    } catch {
      res.status(401);
      throw new Error("Not authorized, please sign in again");
    }
  } else {
    res.status(401);
    throw new Error("Not authorized, no token");
  }
});

const admin = (req, res, next) => {
  if (req.user?.isAdmin) return next();
  res.status(403);
  throw new Error("Admin access required");
};

export { protect, admin };
