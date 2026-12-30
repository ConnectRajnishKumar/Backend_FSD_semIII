/**
 * MongoDB connection helper using Mongoose.
 */

const mongoose = require('mongoose');

async function connectDB(uri) {
  const connectionUri = uri || process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/studentDB';
  await mongoose.connect(connectionUri, { serverSelectionTimeoutMS: 5000 });
  console.log(`Connected to MongoDB database: ${mongoose.connection.name}`);
  return mongoose.connection;
}

async function disconnectDB() {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB.');
  }
}

module.exports = { connectDB, disconnectDB };
