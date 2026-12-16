
import dotenv from "dotenv";
import connectDB from "../config/db.js";
import User from "../models/User.js";
import Product from "../models/Product.js";
import products from "./products.js";

dotenv.config();

const importData = async () => {
  try {
    await connectDB();

    let admin = await User.findOne({
      $or: [
        { username: process.env.ADMIN_USERNAME || "saqibabro" },
        { email: process.env.ADMIN_EMAIL || "admin@saqibkart.com" },
      ],
    });

    if (!admin) {
      if (!process.env.ADMIN_PASSWORD) {
        throw new Error(
          "ADMIN_PASSWORD is required to create a new admin account."
        );
      }

      admin = await User.create({
        name: "Saqib Anwar",
        username: process.env.ADMIN_USERNAME || "saqibabro",
        email: process.env.ADMIN_EMAIL || "admin@saqibkart.com",
        password: process.env.ADMIN_PASSWORD,
        isAdmin: true,
      });

      console.log("Admin created.");
    } else {
      console.log("Existing admin found.");
    }

    let added = 0;
    let updated = 0;

    for (const product of products) {
      const existing = await Product.findOne({ name: product.name });

      if (existing) {
        Object.assign(existing, product, { user: admin._id });
        await existing.save();
        updated++;
      } else {
        await Product.create({ ...product, user: admin._id });
        added++;
      }
    }

    console.log("Product import completed!");
    console.log(`Added: ${added}`);
    console.log(`Updated: ${updated}`);
    console.log(`Total products in MongoDB: ${await Product.countDocuments()}`);
    console.log(
      `Admin login -> username: ${process.env.ADMIN_USERNAME || "saqibabro"}`
    );

    process.exit(0);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

importData();
