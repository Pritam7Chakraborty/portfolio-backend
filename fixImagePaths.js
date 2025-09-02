// fixImagePaths.js
require("dotenv").config();
const mongoose = require("mongoose");
const Project = require("./models/Project"); // Make sure this path is correct

const fixPaths = async () => {
  try {
    // Connect to your MongoDB database
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ MongoDB connected successfully for script.");

    // Find all projects that have '/public/' in their imageUrl
    const projectsToUpdate = await Project.find({
      imageUrl: { $regex: /^\/public\// },
    });

    if (projectsToUpdate.length === 0) {
      console.log("🎉 No image paths to fix. All URLs are correct!");
      mongoose.disconnect();
      return;
    }

    console.log(`Found ${projectsToUpdate.length} projects to update...`);

    // Loop through each project and update its imageUrl
    for (const project of projectsToUpdate) {
      const oldUrl = project.imageUrl;
      const newUrl = oldUrl.replace("/public/", "/");
      project.imageUrl = newUrl;
      await project.save();
      console.log(`Updated: ${oldUrl} -> ${newUrl}`);
    }

    console.log("✅ All image paths have been successfully fixed!");
  } catch (error) {
    console.error("❌ Error running the script:", error);
  } finally {
    // Disconnect from the database
    await mongoose.disconnect();
    console.log("🔌 Database connection closed.");
  }
};

// Run the function
fixPaths();