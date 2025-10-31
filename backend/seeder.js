import dotenv from "dotenv";
import connectDB from "./config/db.js";
import User from "./models/userModel.js";
import bcrypt from "bcryptjs";

dotenv.config();

// Usage:
//  node seeder.js           => upsert mode (won't overwrite existing users)
//  node seeder.js --force   => destructive mode (deletes all users then inserts)

const users = [
  { name: "Alice", email: "alice@example.com", password: "password123" },
  { name: "Bob", email: "bob@example.com", password: "password123" },
  { name: "Carol", email: "carol@example.com", password: "password123" },
];

const seedUsers = async () => {
  try {
    await connectDB();

    const force = process.argv.includes("--force");

    if (force) {
      console.log("--force detected: removing existing users (CAUTION)");
      await User.deleteMany({});
    }

    for (const u of users) {
      const existing = await User.findOne({ email: u.email });
      if (existing) {
        if (force) {
          const hashed = await bcrypt.hash(u.password, 10);
          await User.findOneAndUpdate(
            { email: u.email },
            { name: u.name, password: hashed }
          );
          console.log(`Replaced user: ${u.email}`);
        } else {
          console.log(`Skipped existing user: ${u.email}`);
        }
      } else {
        const hashed = await bcrypt.hash(u.password, 10);
        await User.create({ name: u.name, email: u.email, password: hashed });
        console.log(`Inserted user: ${u.email}`);
      }
    }

    console.log("Seeding complete.");
    process.exit(0);
  } catch (error) {
    console.error("Seeding error:", error);
    process.exit(1);
  }
};

seedUsers();
