const express = require("express");

const router = express.Router();

// Test chat API
router.post("/", (req, res) => {
  const { message } = req.body;

  if (!message) {
    return res.status(400).json({
      success: false,
      message: "Please enter a message",
    });
  }

  res.json({
    success: true,
    userMessage: message,
    reply: "Hello! I am Rail Smart GPT. How can I help with your journey?",
  });
});

module.exports = router;