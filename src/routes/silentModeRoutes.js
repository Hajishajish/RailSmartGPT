const express = require("express");
const router = express.Router();

let silentRequests = [];

const availableNeeds = [
  "Drinking Water",
  "Need Assistance",
  "Need Food",
  "I Am Lost",
  "Medical Help",
  "Accessibility Support"
];

// Create a silent assistance request
router.post("/request", (req, res) => {
  const { passengerId, need, location, consent } = req.body;

  if (!consent) {
    return res.status(403).json({
      success: false,
      message: "Passenger consent is required."
    });
  }

  if (!passengerId || !need || !location) {
    return res.status(400).json({
      success: false,
      message: "Please provide all required details."
    });
  }

  if (!availableNeeds.includes(need)) {
    return res.status(400).json({
      success: false,
      message: "Invalid assistance request."
    });
  }

  const request = {
    id: Date.now(),
    passengerId,
    need,
    location,
    status: "pending"
  };

  silentRequests.push(request);

  res.status(201).json({
    success: true,
    message: "Silent assistance request created.",
    request
  });
});

// View assistance requests
router.get("/requests", (req, res) => {
  res.json({
    success: true,
    requests: silentRequests
  });
});

module.exports = router;