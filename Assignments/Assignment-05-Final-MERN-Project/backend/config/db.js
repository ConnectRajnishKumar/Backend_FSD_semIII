const mongoose = require('mongoose');

const DEFAULT_URI = 'mongodb://127.0.0.1:27017/StudentManagementDB';

async function connectDB(uri) {
  const mongoUri = uri || process.env.MONGO_URI || DEFAULT_URI;

  mongoose.set('strictQuery', true);
  await mongoose.connect(mongoUri, {
    serverSelectionTimeoutMS: 8000
  });

  console.log(`MongoDB Connected: ${mongoose.connection.host}/${mongoose.connection.name}`);
  return mongoose.connection;
}

async function disconnectDB() {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
  }
}

module.exports = { connectDB, disconnectDB };
