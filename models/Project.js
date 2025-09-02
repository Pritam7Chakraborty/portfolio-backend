// server/models/Project.js
const mongoose = require("mongoose");

const ProjectSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  imageUrl: {
    type: String, // We'll store a URL to the image
    required: true,
  },
  techStack: {
    type: [String], // An array of strings like ["React", "Node.js"]
    default: [],
  },
  githubLink: {
    type: String,
  },
  liveLink: {
    type: String,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Project", ProjectSchema);