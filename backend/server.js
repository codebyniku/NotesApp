
require('dotenv').config();

const app = require('./src/app');
const connectDB = require('./src/db/db');

const startServer = async () => {
    try {
        await connectDB();

        const PORT = process.env.PORT || process.env.PORT_URL || 3000;

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.error('Database connection failed:', error);
        process.exit(1);
    }
};

startServer();
