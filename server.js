const dotenv = require('dotenv');
const app = require('./app');
const { connectDatabase, ensureRequiredCollections } = require('./config/db');

dotenv.config();

const PORT = process.env.PORT || 3000;

const startServer = async () => {
    try {
        await connectDatabase();
        await ensureRequiredCollections();
        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    } catch (error) {
        console.error('Startup error:', error.message);
        process.exit(1);
    }
};

startServer();
