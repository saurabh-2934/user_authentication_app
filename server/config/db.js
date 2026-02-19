const mongoose = require("mongoose");
require("dotenv").config();

const connectDb = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("mongoDb connection successfull");
  } catch (err) {
    console.error(`mongoDb connection failed: ${err.message}`);
    process.exit(1);
  }
};

module.exports = connectDb;
