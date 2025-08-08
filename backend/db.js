const mongoose = require("mongoose");

async function connectDB() {
  try {
    await mongoose.connect("mongodb://localhost:27017/whatsapp", {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log("✅ Connected to local MongoDB");
  } catch (err) {
    console.error("❌ MongoDB connection error:", err);
    process.exit(1);
  }
}

connectDB();

module.exports = mongoose;
