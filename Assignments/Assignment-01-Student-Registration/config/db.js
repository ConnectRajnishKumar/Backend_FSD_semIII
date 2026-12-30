const mongoose = require('mongoose');

const DEFAULT_URI = 'mongodb://127.0.0.1:27017/StudentDB';

async function connectDB(uri) {
  const mongoUri = uri || process.env.MONGO_URI || DEFAULT_URI;

  mongoose.set('strictQuery', true);
  await mongoose.connect(mongoUri, {
    serverSelectionTimeoutMS: 5000
  });

  console.log(`MongoDB Connected: ${mongoose.connection.host}/${mongoose.connection.name}`);
  return mongoose.connection;
}

module.exports = connectDB;
