import mongoose from "mongoose";

const notificationSchema = new mongoose.Schema(
  {
    recipient: { type: mongoose.Schema.Types.ObjectId, required: true, ref: "User", index: true },
    type: { type: String, enum: ["NEW_ORDER", "NEW_REVIEW", "NEW_CUSTOMER"], required: true },
    title: { type: String, required: true, trim: true },
    message: { type: String, required: true, trim: true },
    order: { type: mongoose.Schema.Types.ObjectId, ref: "Order", default: null },
    product: { type: mongoose.Schema.Types.ObjectId, ref: "Product", default: null },
    customer: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
    isRead: { type: Boolean, default: false, index: true },
  },
  { timestamps: true }
);

notificationSchema.index({ recipient: 1, createdAt: -1 });

export default mongoose.model("Notification", notificationSchema);
