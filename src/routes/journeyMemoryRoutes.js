const express = require("express");
const router = express.Router();

// Temporary demo storage
let passengerPreferences = {};

// Save passenger preferences with consent
router.post("/save", (req, res) => {
  const { passengerId, preferences, consent } = req.body;

  if (!consent) {
    return res.status(403).json({
      success: false,
      message: "Passenger permission is required."
    });
  }

  if (!passengerId || !preferences) {
    return res.status(400).json({
      success: false,
      message: "Passenger ID and preferences are required."
    });
  }

  passengerPreferences[passengerId] = preferences;

  res.json({
    success: true,
    message: "Journey preferences saved successfully!",
    preferences
  });
});

// View saved preferences
router.get("/:passengerId", (req, res) => {
  const preferences =
    passengerPreferences[req.params.passengerId];

  if (!preferences) {
    return res.status(404).json({
      success: false,
      message: "No saved preferences found."
    });
  }

  res.json({ success: true, preferences });
});

// Delete saved preferences
router.delete("/:passengerId", (req, res) => {
  delete passengerPreferences[req.params.passengerId];

  res.json({
    success: true,
    message: "Journey preferences deleted."
  });
});

module.exports = router;