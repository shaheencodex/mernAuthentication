import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ MongoDB Connected");
  } catch (error) {
    console.error("❌ MongoDB Connection Failed:", error.message);
    // In production we want to stop the process so issues are visible.
    // In development, avoid exiting immediately so you can run the server
    // for debugging (e.g., to reproduce a front-end network error) even
    // if the DB credentials are not configured yet.
    if (process.env.NODE_ENV === "production") {
      process.exit(1);
    }
  }
};

export default connectDB;
