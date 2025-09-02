// server/routes/projects.js
const express = require("express");
const router = express.Router();
const Project = require("../models/Project");
const auth = require("../middleware/auth");

router.get("/", async (req, res) => {
   try {
    const page = parseInt(req.query.page) || 1; // Current page, default to 1
    const limit = parseInt(req.query.limit) || 6; // Items per page, default to 6
    const skip = (page - 1) * limit; // Calculate items to skip

    // Get the total number of projects to help the frontend
    const totalProjects = await Project.countDocuments();

    const projects = await Project.find()
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    res.json({
      projects,
      totalPages: Math.ceil(totalProjects / limit),
      currentPage: page,
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server Error");
  }
});

router.get("/:id", async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) {
      return res.status(404).json({ msg: "Project not found" });
    }
    res.json(project);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server Error");
  }
});

router.post("/", auth, async (req, res) => {
  const { title, description, imageUrl, techStack, githubLink, liveLink } = req.body;

  try {
    const newProject = new Project({
      title,
      description,
      imageUrl,
      techStack,
      githubLink,
      liveLink,
    });

    const project = await newProject.save();
    res.status(201).json(project);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server Error");
  }
});

router.put("/:id", auth, async (req, res) => {
  try {
    // Find the project by its ID and update it with the new data from the request body
    const updatedProject = await Project.findByIdAndUpdate(
      req.params.id, // The ID from the URL
      req.body, // The new data to update with
      { new: true, runValidators: true } // Options: return the updated document and run schema validators
    );

    if (!updatedProject) {
      return res.status(404).json({ msg: "Project not found" });
    }

    res.json(updatedProject);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server Error");
  }
});

router.delete("/:id", auth, async (req, res) => {
  try {
    const project = await Project.findByIdAndDelete(req.params.id);

    if (!project) {
      return res.status(404).json({ msg: "Project not found" });
    }

    res.json({ msg: "Project removed successfully" });
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server Error");
  }
});

module.exports = router;