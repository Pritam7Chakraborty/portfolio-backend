// server/routes/contact.js
const express = require("express");
const router = express.Router();
const Contact = require("../models/Contact"); // Import the model

// @route   POST api/contact
// @desc    Submit a contact form message
// @access  Public
router.post("/", async (req, res) => {
  const { name, email, message } = req.body;

  // Basic validation
  if (!name || !email || !message) {
    return res.status(400).json({ msg: "Please enter all fields." });
  }

  try {
    const newContact = new Contact({
      name,
      email,
      message,
    });

    const savedContact = await newContact.save();
    res
      .status(201)
      .json({ success: true, msg: "Message sent successfully!" });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ success: false, msg: "Server Error" });
  }
});

module.exports = router;