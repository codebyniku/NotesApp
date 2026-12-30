
require('dotenv').config();

const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4']);

const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URL);

        console.log('Connect MongoDB');

    } catch (error) {
        console.error('MongoDB Error:', error);
        throw error;
    }
};

module.exports = connectDB;
