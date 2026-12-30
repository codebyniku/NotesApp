
require('dotenv').config();

const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URL);

        console.log('Connected to MongoDB');

    } catch (error) {
        console.error('MongoDB Error:', error);
        throw error;
    }
};

module.exports = connectDB;
