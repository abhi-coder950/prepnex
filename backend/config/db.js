const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`DATABASE WARNING: MongoDB unavailable (${error.message}). Running in mock mode.`);
  }
};

module.exports = connectDB;
