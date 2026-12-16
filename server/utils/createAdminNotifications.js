import User from "../models/User.js";
import Notification from "../models/Notification.js";

export const notifyAdmins = async ({ type, title, message, order = null, product = null, customer = null }) => {
  try {
    const admins = await User.find({ isAdmin: true }).select("_id").lean();
  if (!admins.length) return;

    await Notification.insertMany(
      admins.map((admin) => ({
      recipient: admin._id,
      type,
      title,
      message,
      order,
      product,
      customer,
      }))
    );
  } catch (error) {
    console.error("Admin notification error:", error.message);
  }
};
