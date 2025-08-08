import mongoose from "mongoose";
import dotenv from "dotenv";
import jsonlogger from 'session-logger';

dotenv.config(); // Load variables from .env

export const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true
        });
        console.log("✅ DB connected");
        jsonlogger();
    } catch (error) {
        console.error("❌ MongoDB connection error:", error.message);
        process.exit(1); // Stop app if DB fails to connect
    }
};
