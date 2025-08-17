
// src/server.ts
import { connect } from "mongoose";
import { app } from "./app";
import { PORT, MONGODB_URI } from "./config";
import { logger } from "./config/logger";

(async () => {
    try {

        await connect(MONGODB_URI);
        logger.info("🗄️  Connected to MongoDB");

        app.listen(PORT, () => {
            logger.info(`🚀 Server running on http://localhost:${PORT}`);
        });
    } catch (error) {
        logger.error("❌ Failed to start server or connect to DB", error);
        process.exit(1);
    }
})();
