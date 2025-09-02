// server/server.js
require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const User = require("./models/User");

const app = express();
const PORT = process.env.PORT || 5000;

// --- Middlewares ---
app.use(cors());
app.use(express.json());

// --- MongoDB Connection (Simplified) ---
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected successfully!");

    // Automatic Admin Creation Script
    const setupAdmin = async () => {
      try {
        const userCount = await User.countDocuments();
        if (userCount === 0) {
          const adminUsername = process.env.ADMIN_USERNAME;
          const adminPassword = process.env.ADMIN_PASSWORD;

          if (!adminUsername || !adminPassword) {
            console.log("⚠️ ADMIN_USERNAME or ADMIN_PASSWORD not set in .env. Skipping admin creation.");
            return;
          }

          const adminUser = new User({
            username: adminUsername,
            password: adminPassword,
          });

          await adminUser.save();
          console.log("✅ Admin user created successfully!");
        } else {
          console.log("Admin user already exists. Skipping creation.");
        }
      } catch (error) {
        console.error("Error during admin user setup:", error);
      }
    };
    setupAdmin();
  })
  .catch((err) => console.error("MongoDB connection error:", err));

// --- API Routes ---
app.use("/api/auth", require("./routes/auth"));
app.use("/api/contact", require("./routes/contact"));
app.use("/api/projects", require("./routes/projects"));

// --- Start the Server ---
app.listen(PORT, '0.0.0.0', () => {
  // --- (Improved Log Message) ---
  console.log(`Server is running on port ${PORT}`);
});