const express = require("express");
const { randomUUID } = require("crypto");
const LostBelonging = require("../models/LostBelonging");

const router = express.Router();

// Create a lost, found or suspected theft report
router.post("/report", async (req, res) => {
  try {
    const {
      passengerId,
      itemName,
      brand,
      model,
      color,
      description,
      location,
      type,
      suspectedTheft,
      contact
    } = req.body;

    if (!passengerId || !itemName || !location || !type) {
      return res.status(400).json({
        success: false,
        message: "Required details are missing."
      });
    }

    if (
      typeof type !== "string" ||
      !["lost", "found"].includes(type.toLowerCase())
    ) {
      return res.status(400).json({
        success: false,
        message: "Type must be lost or found."
      });
    }

    const report = await LostBelonging.create({
      caseId: "RSG-" + randomUUID().slice(0, 8).toUpperCase(),
      passengerId,
      itemName,
      brand: brand || "",
      model: model || "",
      color: color || "",
      description: description || "",
      location,
      type: type.toLowerCase(),
      suspectedTheft: suspectedTheft === true,
      contact: contact || null,
      status: "open"
    });

    // Find matching reports of the opposite type
    const oppositeType = report.type === "lost" ? "found" : "lost";

    const matches = await LostBelonging.find({
      _id: { $ne: report._id },
      type: oppositeType,
      itemName: {
        $regex: "^" + report.itemName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "$",
        $options: "i"
      }
    }).select("caseId itemName brand color location type");

    const compatibleMatches = matches.filter(item => {
      const sameBrand =
        !report.brand ||
        !item.brand ||
        item.brand.toLowerCase() === report.brand.toLowerCase();

      const sameColor =
        !report.color ||
        !item.color ||
        item.color.toLowerCase() === report.color.toLowerCase();

      return sameBrand && sameColor;
    });

    const publicReport = report.toObject();
    delete publicReport.contact;

    res.status(201).json({
      success: true,
      message: "Protection case created and saved in MongoDB.",
      report: publicReport,
      possibleMatches: compatibleMatches,
      securityGuidance: report.suspectedTheft
        ? "Please contact authorized RPF or GRP personnel."
        : "Check possible matches and contact authorized station staff."
    });

  } catch (error) {
    console.error("Lost report error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to create report."
    });
  }
});

// View all reports without private contact details
router.get("/reports", async (req, res) => {
  try {
    const reports = await LostBelonging.find()
      .select("-contact")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      reports
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to fetch reports."
    });
  }
});

// Track a case
router.get("/case/:caseId", async (req, res) => {
  try {
    const report = await LostBelonging.findOne({
      caseId: req.params.caseId
    }).select("-contact");

    if (!report) {
      return res.status(404).json({
        success: false,
        message: "Case not found."
      });
    }

    res.json({
      success: true,
      report
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to track case."
    });
  }
});
    // Update case status
router.patch("/case/:caseId/status", async (req, res) => {
  try {
    const { status } = req.body;

    const allowedStatuses = [
      "open",
      "returned",
      "resolved",
      "closed"
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid status. Use open, returned, resolved or closed."
      });
    }

    const report = await LostBelonging.findOneAndUpdate(
      { caseId: req.params.caseId },
      { status },
      { new: true, runValidators: true }
    ).select("-contact");

    if (!report) {
      return res.status(404).json({
        success: false,
        message: "Case not found."
      });
    }

    res.json({
      success: true,
      message: "Case status updated successfully.",
      report
    });

  } catch (error) {
    console.error("Status update error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to update case status."
    });
  }
});
module.exports = router;
