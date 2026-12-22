const express = require("express");

const router = express.Router();

// Find facilities inside a railway station
const stationFacilities = [
  {
    name: "Platform 1",
    type: "platform",
    location: "Main station building"
  },
  {
    name: "Waiting Hall",
    type: "waiting",
    location: "Near the main entrance"
  },
  {
    name: "Washroom",
    type: "restroom",
    location: "Near Platform 1"
  },
  {
    name: "Ticket Counter",
    type: "ticket",
    location: "Main entrance"
  }
];

router.get("/facilities", (req, res) => {
  res.json({
    success: true,
    note: "Demo station data - not live railway information",
    facilities: stationFacilities
  });
});

router.get("/search", (req, res) => {
  const query = (req.query.q || "").toLowerCase();

  const results = stationFacilities.filter((facility) =>
    facility.name.toLowerCase().includes(query) ||
    facility.type.toLowerCase().includes(query)
  );

  res.json({
    success: true,
    results
  });
});

module.exports = router;