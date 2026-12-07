const mongoose = require('mongoose');

let memoryServer;

const connectDB = async () => {
  let mongoUri = process.env.MONGO_URI;

  if (process.env.USE_MEMORY_DB === 'true') {
    const { MongoMemoryServer } = require('mongodb-memory-server');
    memoryServer = await MongoMemoryServer.create();
    mongoUri = memoryServer.getUri();
    console.log('Using local in-memory MongoDB');
  } else if (!mongoUri || mongoUri.includes('<db_password>')) {
    throw new Error('MONGO_URI is missing or contains a placeholder password');
  }

  try {
    const connection = await mongoose.connect(mongoUri);
    console.log(`MongoDB Connected: ${connection.connection.host}`);
  } catch (error) {
    if (memoryServer) await memoryServer.stop();
    throw new Error(`MongoDB connection failed: ${error.message}`);
  }
};

const disconnectDB = async () => {
  await mongoose.disconnect();
  if (memoryServer) {
    await memoryServer.stop();
    memoryServer = undefined;
  }
};

module.exports = connectDB;
module.exports.disconnectDB = disconnectDB;