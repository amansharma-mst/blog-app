const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

// const { Resolver } = require('node:dns');
// const resolver = new Resolver();
// resolver.setServers(['8.8.8.8']);

// Connect to MongoDB using Mongoose
const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGODB_URI;
    if (!mongoURI) {
      throw new Error('MONGODB_URI must be defined in .env file');
    }

    await mongoose.connect(mongoURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('MongoDB connected successfully');
  } catch (error) {
    console.error('MongoDB connection failed:', error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
