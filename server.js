// server/server.js
require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const User = require("./models/User"); // This import is needed

const app = express();
const PORT = process.env.PORT || 5000;

// --- Middlewares ---
app.use(cors());
app.use(express.json());

// --- MongoDB Connection ---
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log("MongoDB connected successfully!");

    // --- 🔽 ADD THE AUTOMATIC ADMIN CREATION SCRIPT HERE 🔽 ---
    const setupAdmin = async () => {
      try {
        // Check if there are any users in the database
        const userCount = await User.countDocuments();
        if (userCount === 0) {
          // If no users, create the admin user from .env variables
          const adminUsername = process.env.ADMIN_USERNAME;
          const adminPassword = process.env.ADMIN_PASSWORD;

          if (!adminUsername || !adminPassword) {
            console.log(
              "⚠️ ADMIN_USERNAME or ADMIN_PASSWORD not set in .env. Skipping admin creation."
            );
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
    // --- 🔼 END OF SCRIPT 🔼 ---
    
  })
  .catch((err) => console.error("MongoDB connection error:", err));

// --- API Routes ---
app.use("/api/auth", require("./routes/auth"));
app.use("/api/contact", require("./routes/contact"));
app.use("/api/projects", require("./routes/projects"));

// --- Start the Server ---
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});