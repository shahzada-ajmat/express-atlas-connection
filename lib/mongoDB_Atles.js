import mongoose from 'mongoose';

const connectDB = async (url) => {
    try {
        await mongoose.connect(url);
        console.log("✅ MongoDB Connection Successful");
    } catch (error) {
        console.error("❌ Connection Failed:", error.message);
        process.exit(1);
    }
};

export default connectDB;