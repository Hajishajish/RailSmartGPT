const express = require("express");
const router = express.Router();

// Temporary demo storage
let buddyRequests = [];

// Create an assistance request
router.post("/request", (req, res) => {
  const { passengerId, journey, assistance, consent } = req.body;

  if (!consent) {
    return res.status(403).json({
      success: false,
      message: "Passenger consent is required."
    });
  }

  if (!passengerId || !journey || !assistance) {
    return res.status(400).json({
      success: false,
      message: "Please provide all required details."
    });
  }

  const newRequest = {
    id: Date.now(),
    passengerId,
    journey,
    assistance,
    status: "open"
  };

  buddyRequests.push(newRequest);

  res.status(201).json({
    success: true,
    message: "Journey Buddy request created!",
    request: newRequest
  });
});

// View available requests
router.get("/requests", (req, res) => {
  res.json({
    success: true,
    requests: buddyRequests.filter(
      request => request.status === "open"
    )
  });
});

module.exports = router;