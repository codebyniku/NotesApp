
require('dotenv').config();

const app = require('./src/app');
const connectDB = require('./src/db/db');

const startServer = async () => {
    try {
        await connectDB();

        app.listen(process.env.PORT_URL, () => {
            console.log(`Server is running on port ${process.env.PORT_URL}`);
        });

    } catch (error) {
        console.error("Database connection failed:", error);
        process.exit(1);
    }
};

startServer();
