import dotenv from "dotenv";
import connectDB from "./config/db.js";
import User from "./models/userModel.js";
import jwt from "jsonwebtoken";

dotenv.config();

const generate = async () => {
  try {
    await connectDB();
    const users = await User.find({});
    if (!users.length) {
      console.log("No users found to generate tokens for.");
      process.exit(0);
    }

    const secret = process.env.JWT_SECRET;
    if (!secret) {
      console.error("JWT_SECRET not set in environment.");
      process.exit(1);
    }

    users.forEach((u) => {
      const token = jwt.sign({ id: u._id }, secret, { expiresIn: "7d" });
      console.log(`${u.email} -> ${token}`);
    });

    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

generate();
