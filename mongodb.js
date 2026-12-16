const { MongoClient } = require("mongodb");

const uri = "mongodb+srv://saqibabro595_db_user:<IloveAllah24sw046>@ecommerce-saqib.2j2illu.mongodb.net/?appName=ecommerce-saqib";

const client = new MongoClient(uri);

async function connectDB() {
  try {
    await client.connect();
    console.log("MongoDB connected successfully!");
  } catch (error) {
    console.error("MongoDB connection failed:", error);
  }
}

connectDB();