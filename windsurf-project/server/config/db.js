// server/config/db.js

const mongoose = require('mongoose');
const { TIMEOUTS } = require('../utils/constants');

/**
 * Connects to the MongoDB database with error handling and timeouts.
 */
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: TIMEOUTS.DB_CONNECTION,
      socketTimeoutMS: TIMEOUTS.DB_SOCKET,
      retryWrites: true,
      w: 'majority',
    });
    console.log(`✓ MongoDB Connected: ${conn.connection.host}`);
    return conn;
  } catch (error) {
    console.error(`✗ Error connecting to MongoDB: ${error.message}`);
    throw error;
  }
};

module.exports = connectDB;
